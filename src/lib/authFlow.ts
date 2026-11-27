/**
 * Pure model of the sign-in flows shown in the ONVIX auth simulator.
 * Kept framework-free so it can be unit tested and reasoned about on its own.
 * Endpoint paths are Better Auth-style illustrations, not ONVIX's real API.
 */

export type AuthMethod = "password" | "otp" | "social" | "passkey" | "reset";
export type Provider = "Google" | "GitHub" | "Facebook" | "LINE";

export type Screen =
  | "credentials"
  | "email"
  | "code"
  | "totp"
  | "providers"
  | "consent"
  | "passkey"
  | "inbox"
  | "new-password"
  | "verifying"
  | "session"
  | "dashboard"
  | "signin-again";

export type AuthStep = {
  id: string;
  title: string;
  detail: string;
  screen: Screen;
  /** Network call made while this step runs, if any. */
  request?: { method: "GET" | "POST"; path: string; status: number; note?: string };
  /** Which actor performs the step — drives the colour in the sequence view. */
  actor: "user" | "client" | "server" | "provider" | "browser";
};

export type FlowOptions = { twoFactor: boolean; provider: Provider };

export const methodLabels: Record<AuthMethod, string> = {
  password: "Email + password",
  otp: "Email OTP",
  social: "Social login",
  passkey: "Passkey",
  reset: "Password reset",
};

/** Methods where the 2FA challenge applies in this illustration. */
export const supportsTwoFactor = (m: AuthMethod) => m === "password" || m === "social";

const twoFactorStep: AuthStep = {
  id: "totp",
  title: "Second factor",
  detail: "Account has 2FA enabled, so the session is held until a valid TOTP code is entered.",
  screen: "totp",
  actor: "user",
  request: { method: "POST", path: "/api/auth/two-factor/verify-totp", status: 200 },
};

const sessionStep: AuthStep = {
  id: "session",
  title: "Session issued",
  detail: "Better Auth sets an httpOnly session cookie that the client reads the session from.",
  screen: "session",
  actor: "server",
  request: { method: "GET", path: "/api/auth/get-session", status: 200, note: "Set-Cookie: session (httpOnly)" },
};

const redirectStep: AuthStep = {
  id: "redirect",
  title: "Middleware lets them in",
  detail: "Middleware validates the session before the protected route renders.",
  screen: "dashboard",
  actor: "client",
  request: { method: "GET", path: "/dashboard", status: 200, note: "middleware: session ok" },
};

export function buildFlow(method: AuthMethod, opts: FlowOptions): AuthStep[] {
  const withTwoFactor = (steps: AuthStep[]) =>
    opts.twoFactor && supportsTwoFactor(method) ? [...steps, twoFactorStep] : steps;

  switch (method) {
    case "password":
      return [
        ...withTwoFactor([
          {
            id: "credentials",
            title: "Enter credentials",
            detail: "User submits email and password from the sign-in form.",
            screen: "credentials",
            actor: "user",
          },
          {
            id: "verify",
            title: "Verify credentials",
            detail: "Credentials are verified server-side by Better Auth.",
            screen: "verifying",
            actor: "server",
            request: {
              method: "POST",
              path: "/api/auth/sign-in/email",
              status: 200,
              note: opts.twoFactor ? "twoFactorRedirect: true" : undefined,
            },
          },
        ]),
        sessionStep,
        redirectStep,
      ];

    case "otp":
      return [
        {
          id: "email",
          title: "Enter email",
          detail: "Passwordless: the user only provides an email address.",
          screen: "email",
          actor: "user",
        },
        {
          id: "send",
          title: "Code emailed",
          detail: "A short-lived one-time code is generated and emailed to the user.",
          screen: "verifying",
          actor: "server",
          request: { method: "POST", path: "/api/auth/email-otp/send-verification-otp", status: 200 },
        },
        {
          id: "code",
          title: "Enter the code",
          detail: "User enters the code; the server verifies it and signs them in.",
          screen: "code",
          actor: "user",
          request: { method: "POST", path: "/api/auth/sign-in/email-otp", status: 200 },
        },
        sessionStep,
        redirectStep,
      ];

    case "social":
      return [
        ...withTwoFactor([
          {
            id: "providers",
            title: `Continue with ${opts.provider}`,
            detail: "Google, Facebook, GitHub and LINE — auth providers are managed from the admin console.",
            screen: "providers",
            actor: "user",
            request: { method: "POST", path: "/api/auth/sign-in/social", status: 200, note: `provider: ${opts.provider.toLowerCase()}` },
          },
          {
            id: "consent",
            title: `${opts.provider} consent`,
            detail: "User approves access on the provider's own page; the app never sees their provider password.",
            screen: "consent",
            actor: "provider",
          },
          {
            id: "callback",
            title: "OAuth callback",
            detail: "Provider redirects back to the callback, where the server signs the user in or creates their account.",
            screen: "verifying",
            actor: "server",
            request: { method: "GET", path: `/api/auth/callback/${opts.provider.toLowerCase()}`, status: 302 },
          },
        ]),
        sessionStep,
        redirectStep,
      ];

    case "passkey":
      return [
        {
          id: "passkey",
          title: "Choose passkey",
          detail: "No password at all — the client asks the server for a WebAuthn challenge.",
          screen: "passkey",
          actor: "user",
          request: { method: "GET", path: "/api/auth/passkey/generate-authenticate-options", status: 200 },
        },
        {
          id: "biometric",
          title: "Device verifies the user",
          detail: "navigator.credentials.get() opens the OS prompt (Touch ID, Windows Hello, phone).",
          screen: "passkey",
          actor: "browser",
        },
        {
          id: "assert",
          title: "Verify signed assertion",
          detail: "Server checks the signature against the stored public key. Nothing secret ever leaves the device.",
          screen: "verifying",
          actor: "server",
          request: { method: "POST", path: "/api/auth/passkey/verify-authentication", status: 200 },
        },
        sessionStep,
        redirectStep,
      ];

    case "reset":
      return [
        {
          id: "forgot",
          title: "Request a reset",
          detail: "User asks for a reset link for their email address.",
          screen: "email",
          actor: "user",
          request: { method: "POST", path: "/api/auth/request-password-reset", status: 200 },
        },
        {
          id: "inbox",
          title: "Reset link emailed",
          detail: "Reset email goes out from a template — email templates are managed in the admin console.",
          screen: "inbox",
          actor: "server",
        },
        {
          id: "new-password",
          title: "Choose a new password",
          detail: "User sets a new password using the single-use token from the email.",
          screen: "new-password",
          actor: "user",
          request: { method: "POST", path: "/api/auth/reset-password", status: 200 },
        },
        {
          id: "signin-again",
          title: "Back to sign in",
          detail: "User signs in with the new password.",
          screen: "signin-again",
          actor: "client",
        },
      ];
  }
}

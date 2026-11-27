import { describe, expect, it } from "vitest";
import { buildFlow, supportsTwoFactor, type AuthMethod } from "./authFlow";

const base = { twoFactor: false, provider: "GitHub" as const };
const methods: AuthMethod[] = ["password", "otp", "social", "passkey", "reset"];

describe("buildFlow", () => {
  it.each(methods)("%s produces unique step ids", (m) => {
    const ids = buildFlow(m, base).map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(methods.filter((m) => m !== "reset"))("%s ends in a session and a protected redirect", (m) => {
    const ids = buildFlow(m, base).map((s) => s.id);
    expect(ids.slice(-2)).toEqual(["session", "redirect"]);
  });

  it("password reset ends back at sign in, without issuing a session", () => {
    const ids = buildFlow("reset", base).map((s) => s.id);
    expect(ids.at(-1)).toBe("signin-again");
    expect(ids).not.toContain("session");
  });

  it("inserts the TOTP challenge before the session when 2FA is on", () => {
    for (const m of methods.filter(supportsTwoFactor)) {
      const ids = buildFlow(m, { ...base, twoFactor: true }).map((s) => s.id);
      expect(ids.indexOf("totp")).toBe(ids.indexOf("session") - 1);
    }
  });

  it("ignores the 2FA toggle for methods it does not apply to", () => {
    for (const m of methods.filter((x) => !supportsTwoFactor(x))) {
      expect(buildFlow(m, { ...base, twoFactor: true })).toEqual(buildFlow(m, base));
    }
  });

  it("routes the social callback to the chosen provider", () => {
    const flow = buildFlow("social", { ...base, provider: "LINE" });
    expect(flow.find((s) => s.id === "callback")?.request?.path).toBe("/api/auth/callback/line");
  });
});

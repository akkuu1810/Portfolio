import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Hedvig_Letters_Serif } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const display = Hedvig_Letters_Serif({ subsets: ["latin"], variable: "--font-hedvig", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://akkuu1810.github.io"),
  title: {
    default: `${site.name}, ${site.title}`,
    template: `%s, ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name}, portfolio`,
  authors: [{ name: site.name, url: site.links.linkedin }],
  keywords: [
    "Senior Software Engineer",
    "Senior Frontend Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Frontend architecture",
    "Accessibility",
    site.name,
  ],
  alternates: { canonical: "/Portfolio/" },
  openGraph: {
    type: "profile",
    url: "/Portfolio/",
    siteName: site.name,
    title: `${site.name}, ${site.title}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}, ${site.title}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "oklch(17% 0.014 215)" },
    { media: "(prefers-color-scheme: light)", color: "oklch(97.2% 0.006 215)" },
  ],
  width: "device-width",
  initialScale: 1,
};

/** Runs before paint so the stored/system theme applies without a flash. */
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){d.dataset.theme='light'}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
  sameAs: [site.links.linkedin, site.links.github],
  knowsAbout: ["React", "Next.js", "TypeScript", "Frontend architecture", "Web accessibility", "Node.js"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

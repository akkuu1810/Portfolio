import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-3 py-8 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. Designed and built by me.
        </p>
        <p className="font-mono">
          Next.js · TypeScript · Tailwind CSS · zero UI libraries ·{" "}
          <a href={site.links.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-fg">
            view source
          </a>
        </p>
      </div>
    </footer>
  );
}

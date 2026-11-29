import { site } from "@/content/site";

/** A letter close: the sign-off, where it was written, and how the page was made. */
export function Footer() {
  return (
    <footer className="proof border-t border-rule">
      <div className="container-page grid gap-[var(--space-xl)] py-[var(--space-3xl)] md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="text-muted">With thanks for reading,</p>
          <p className="mt-[var(--space-xs)] font-display text-[clamp(2rem,3vw+1rem,3.25rem)] leading-none tracking-[-0.02em] text-ink">
            {site.name}
          </p>
          <p className="mt-[var(--space-sm)] text-ink-2">
            {site.location}, <time dateTime={String(new Date().getFullYear())}>{new Date().getFullYear()}</time>
          </p>
        </div>
        <div className="flex flex-col justify-end gap-[var(--space-xs)] text-sm text-muted md:col-span-5 md:col-start-8">
          <p>
            Designed and built by me with Next.js, TypeScript and Tailwind CSS, with no UI libraries.{" "}
            <a href={site.links.source} target="_blank" rel="noopener noreferrer" className="link text-ink-2">
              View source
            </a>
          </p>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

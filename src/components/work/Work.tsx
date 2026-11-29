import { Section } from "@/components/ui/Section";
import { OnvixCase } from "./OnvixCase";
import { RolevanceCase } from "./RolevanceCase";
import { BandelCase } from "./BandelCase";
import { CompactCases } from "./CompactCases";

const index = [
  { id: "onvix", name: "ONVIX", kind: "Multi-tenant Backend-as-a-Service", role: "Senior Software Engineer and Frontend Lead", company: "Zentech Softech", here: "Four working views" },
  { id: "rolevance", name: "Rolevance", kind: "AI-powered pharmaceutical sales practice", role: "Frontend Lead", company: "Zentech Softech", here: "A practice session" },
  { id: "bandel", name: "Bandel", kind: "Auto-parts e-commerce", role: "Frontend architecture", company: "Gateway Group", here: "The storefront, keyboard first" },
  { id: "autodap", name: "AutoDap", kind: "Vehicle and parts data-as-a-service", role: "React modules, API and SQL tuning", company: "Gateway Group", here: "The data pipeline" },
  { id: "dismanto", name: "Dismanto", kind: "Car dismantling platform", role: "Angular frontend lead", company: "Gateway Group", here: "The admin, as a wireframe" },
];

const Divider = () => <hr className="my-[var(--section-gap-s)] border-0 border-t border-rule" />;

export function Work() {
  return (
    <Section
      id="work"
      space="l"
      title="Products I've architected and led."
      intro="These are client products behind authentication, so instead of screenshots each one is rebuilt here as a working, interactive model. The data is invented; the architecture and the flows are what I built."
    >
      <table className="mb-[var(--section-gap-s)] w-full border-collapse text-left" data-reveal>
        <caption className="visually-hidden">The five products on this page</caption>
        <thead>
          <tr className="border-b border-ink text-sm text-muted">
            <th scope="col" className="pb-[var(--space-sm)] font-medium">Product</th>
            <th scope="col" className="hidden pb-[var(--space-sm)] font-medium md:table-cell">What it is</th>
            <th scope="col" className="hidden pb-[var(--space-sm)] font-medium lg:table-cell">My part</th>
            <th scope="col" className="hidden pb-[var(--space-sm)] font-medium xl:table-cell">Company</th>
            <th scope="col" className="pb-[var(--space-sm)] text-right font-medium">On this page</th>
          </tr>
        </thead>
        <tbody>
          {index.map((p) => (
            <tr key={p.id} className="group border-b border-rule">
              <th scope="row" className="py-[var(--space-md)] pr-[var(--space-lg)] align-baseline font-normal">
                <a
                  href={`#${p.id}`}
                  className="font-display text-[length:var(--text-title)] leading-tight text-ink decoration-accent decoration-1 underline-offset-[0.18em] group-hover:underline"
                >
                  {p.name}
                </a>
              </th>
              <td className="hidden py-[var(--space-md)] pr-[var(--space-lg)] align-baseline text-ink-2 md:table-cell">{p.kind}</td>
              <td className="hidden py-[var(--space-md)] pr-[var(--space-lg)] align-baseline text-ink-2 lg:table-cell">{p.role}</td>
              <td className="hidden py-[var(--space-md)] pr-[var(--space-lg)] align-baseline text-muted xl:table-cell">{p.company}</td>
              <td className="py-[var(--space-md)] text-right align-baseline text-sm text-muted">{p.here}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <OnvixCase />
      <Divider />
      <RolevanceCase />
      <Divider />
      <BandelCase />
      <Divider />
      <CompactCases />
    </Section>
  );
}

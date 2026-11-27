import { Section } from "@/components/ui/Section";
import { OnvixCase } from "./OnvixCase";
import { RolevanceCase } from "./RolevanceCase";
import { BandelCase } from "./BandelCase";
import { CompactCases } from "./CompactCases";

const Divider = () => <hr className="my-20 border-line sm:my-28" />;

export function Work() {
  return (
    <Section
      id="work"
      index="01"
      eyebrow="Selected work"
      title="Products I've architected and led — shown, not described."
      intro="These are client products behind authentication, so instead of screenshots each one is rebuilt here as a working, interactive model. The data is invented; the architecture and the flows are what I built."
    >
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

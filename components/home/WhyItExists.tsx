import { siteConfig } from "@/data/site-config";
import { StartCTA } from "@/components/ui/StartCTA";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Text } from "@/components/ui/Type";

/**
 * Why Native exists, and who it is for. Opens the homepage story before the day-on-Native photos.
 * Keep to the purpose in docs/business.md. No invented claims.
 */
export function WhyItExists() {
  return (
    <Section tone="white">
      <Container>
        <SectionHeading eyebrow="Why Native" title="Busy weeks break the balance. We bring it back.">
          The food we grew up on was a complete plate: dal, sabzi, roti, rice
          and something with protein. With a full working day in{" "}
          {siteConfig.serviceAreaShort}, there is rarely time to plan, shop and
          cook that every day. Something drops, and the plate stops being
          balanced.
        </SectionHeading>
        <Text className="mt-6 max-w-2xl">
          Native Meals brings that balance back. The same familiar everyday
          food, cooked carefully for you: tasty, healthy and complete, without
          asking you to run a kitchen after work.
        </Text>
        <div className="mt-7">
          <StartCTA />
        </div>
      </Container>
    </Section>
  );
}

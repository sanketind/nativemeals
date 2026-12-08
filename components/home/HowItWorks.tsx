import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepList } from "@/components/ui/StepList";

const steps = [
  {
    number: "01",
    title: "Pick the meals",
    body: "Lunch, dinner, or both. A 3-day trial, 2 weeks or 4 weeks.",
  },
  {
    number: "02",
    title: "Tell us where it goes",
    body: "Office gate on days you go in; your door when you are home.",
  },
  {
    number: "03",
    title: "We confirm, then start",
    body: "Price, handover spot and first day, agreed with you. Meals travel to your gate or door in an eco-friendly box.",
  },
];

export function HowItWorks() {
  return (
    <Section tone="field" className="text-stone">
      <Container>
        <SectionHeading tone="inverse" eyebrow="How it works" title="From a choice to a tiffin.">
          Send your details and we confirm everything before the first tiffin.
          Nothing is charged on this site.
        </SectionHeading>
        <StepList steps={steps} className="mt-12 md:mt-16 md:grid-cols-3" />
      </Container>
    </Section>
  );
}

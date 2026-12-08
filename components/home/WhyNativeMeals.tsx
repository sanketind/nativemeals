import { StartCTA } from "@/components/ui/StartCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Text } from "@/components/ui/Type";
import { type as typeStyles } from "@/components/ui/styles";
import { cn } from "@/lib/cn";

/**
 * The one homepage band that explains the tagline: a complete plate and the
 * kitchen rules as USPs. Each line must match kitchenRules in data/site-config.ts.
 */
const points = [
  {
    title: "Zero maida. Millet and multigrain rotis.",
    body: "Every roti is millet or multigrain flour, never refined flour, so everyday carbs stay wholesome.",
  },
  {
    title: "Zero potatoes. Real vegetables.",
    body: "No potatoes as filler or on the side. Every sabzi is made from real vegetables, so the plate stays balanced.",
  },
  {
    title: "Zero preservatives. Cooked fresh.",
    body: "Nothing is added to make food keep longer. Every lunch and dinner is cooked fresh in our own kitchen.",
  },
  {
    title: "Only steel cookware.",
    body: "No non-stick coatings and no aluminium. Every pot and pan in our kitchen is steel.",
  },
];

export function WhyNativeMeals() {
  return (
    <Section id="balanced-better" tone="mist">
      <Container>
        <SectionHeading eyebrow="Everyday food. Balanced better." title="Real ingredients. Zero shortcuts.">
          A complete plate every time: protein, carbs, fats, vegetables and dal,
          cooked to four rules that hold for every meal.
        </SectionHeading>
        <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 md:mt-14 md:gap-y-14">
          {points.map((point) => (
            <li key={point.title} className="border-t-2 border-ink pt-6">
              <h3 className={cn(typeStyles.label, "text-ink")}>{point.title}</h3>
              <Text className="mt-3 max-w-md">{point.body}</Text>
            </li>
          ))}
        </ul>
        <div className="mt-10 max-w-2xl border-t-2 border-ink pt-8 md:mt-14">
          <Text>
            Familiar food, made carefully, that you can eat every day. Grains,
            dals and vegetables bring their micronutrients too. See the
            calories and macros for each plate on this week&apos;s menu.
          </Text>
          <div className="mt-6 flex flex-wrap gap-3">
            <StartCTA />
            <ButtonLink href="#this-week" variant="secondary">
              This week&apos;s menu
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}

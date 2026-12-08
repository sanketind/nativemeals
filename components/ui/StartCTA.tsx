import { ButtonLink } from "@/components/ui/Button";

export function StartCTA({
  href = "/meal-plans#build",
  label = "Start your plan",
  variant = "accent",
  className,
}: {
  href?: string;
  label?: string;
  variant?: "accent" | "primary" | "secondary" | "inverse" | "ghost";
  className?: string;
}) {
  return (
    <ButtonLink href={href} variant={variant} className={className}>
      {label}
    </ButtonLink>
  );
}

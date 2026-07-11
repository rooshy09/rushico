import { LinkButton } from "@/components/primitives/link-button";
import { Section } from "@/components/primitives/section";

export default function NotFound() {
  return (
    <Section
      eyebrow="Not found"
      title="That page is not in the RushiCo structure."
      description="Use the current planned routes: Home, Services, Work, and the approved project slugs."
    >
      <LinkButton href="/" variant="primary">
        Return home
      </LinkButton>
    </Section>
  );
}

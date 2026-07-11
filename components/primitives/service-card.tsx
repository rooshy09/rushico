import type { Service } from "@/data/services";
import { Badge } from "@/components/primitives/badge";
import { LinkButton } from "@/components/primitives/link-button";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex min-h-80 flex-col justify-between border border-line bg-surface p-6 transition duration-200 hover:border-accent/70 hover:bg-surface-soft active:border-accent/70 active:bg-surface-soft">
      <div>
        <p className="mb-4 text-xs font-semibold uppercase text-accent">{service.slug}</p>
        <h2 className="text-2xl font-semibold leading-tight text-text">{service.title}</h2>
        <p className="mt-5 text-sm leading-6 text-muted">{service.description}</p>
      </div>
      <div className="mt-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {service.examples.map((example) => (
            <Badge key={example}>{example}</Badge>
          ))}
        </div>
        <LinkButton href="/services" variant="line">
          {service.cta}
        </LinkButton>
      </div>
    </article>
  );
}

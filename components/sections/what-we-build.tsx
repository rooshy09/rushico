import { Badge } from "@/components/primitives/badge";
import { LinkButton } from "@/components/primitives/link-button";
import { services } from "@/data/services";

export function WhatWeBuild() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="mb-10 grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
        <p className="text-xs font-semibold uppercase text-accent">What we build</p>
        <div>
          <h2 className="max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl">
            Sharp public sites, stronger storefronts, and practical digital
            systems.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            The work stays focused: clarify the offer, improve the experience,
            and give the business a cleaner way to move.
          </p>
          <div className="mt-7">
            <LinkButton href="/services" variant="line">
              Explore services
            </LinkButton>
          </div>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-4">
        {services.map((service, index) => (
          <article
            key={service.slug}
            className="flex min-h-80 flex-col justify-between border border-line bg-surface p-5 transition duration-200 hover:border-accent/70 hover:bg-surface-soft active:border-accent/70 active:bg-surface-soft"
          >
            <div>
              <div className="mb-5 flex items-center justify-between text-xs uppercase text-muted">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>RushiCo</span>
              </div>
              <h3 className="text-2xl font-semibold leading-tight text-text">
                {service.title}
              </h3>
              <p className="mt-5 text-sm leading-6 text-muted">
                {service.description}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {service.examples.map((example) => (
                <Badge key={example}>{example}</Badge>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import type { Service } from "@/data/services";
import { StartProjectButton } from "@/components/primitives/start-project-button";
import { RelatedWork } from "@/components/services/related-work";
import { ServicesReveal } from "@/components/services/services-reveal";
import { ServiceVisual } from "@/components/services/service-visual";
import { cn } from "@/lib/utils";

type ServiceChapterProps = {
  service: Service;
};

export function ServiceChapter({ service }: ServiceChapterProps) {
  const isLight = service.layout === "light";
  const isReversed = service.layout === "reversed";

  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className={cn(
        "scroll-mt-28 border-t px-5 py-20 sm:px-8 sm:py-24 lg:py-32",
        isLight ? "border-text/25 bg-text text-bg" : "border-line",
      )}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.55fr_1.45fr]">
          <ServicesReveal
            as="p"
            duration={480}
            distance={14}
            className={cn(
              "text-xs font-semibold uppercase",
              isLight ? "text-bg/55" : "text-accent",
            )}
          >
            {service.number} / Service
          </ServicesReveal>
          <div>
            <ServicesReveal eager variant="mask" delay={50} duration={700}>
              <h2
                id={`${service.slug}-title`}
                className="max-w-5xl text-5xl font-semibold leading-[0.92] sm:text-7xl lg:text-8xl"
              >
                {service.title}
              </h2>
            </ServicesReveal>
            <ServicesReveal
              as="p"
              delay={120}
              distance={18}
              className={cn(
                "mt-7 max-w-3xl text-xl leading-8 sm:text-2xl sm:leading-9",
                isLight ? "text-bg/75" : "text-text/80",
              )}
            >
              {service.detail}
            </ServicesReveal>
          </div>
        </div>

        <div
          className={cn(
            "mt-14 grid items-start gap-10 lg:mt-20 lg:grid-cols-2 lg:gap-16",
            isReversed && "lg:[&>*:first-child]:order-2",
          )}
        >
          <div className="min-w-0 space-y-12">
            <ServicesReveal delay={isReversed ? 100 : 0} distance={18}>
              <h3 className={isLight ? "text-bg/55" : "text-muted"}>
                {service.purposeHeading}
              </h3>
              <p className="mt-4 max-w-xl text-lg leading-8">
                {service.purposeBody}
              </p>
            </ServicesReveal>

            <div>
              <ServicesReveal delay={50} distance={14}>
                <h3 className={isLight ? "text-bg/55" : "text-muted"}>
                  What this can include
                </h3>
              </ServicesReveal>
              <ul
                className={cn(
                  "mt-4 grid sm:grid-cols-2",
                  isLight ? "border-t border-bg/20" : "border-t border-line",
                )}
              >
                {service.capabilities.map((capability, index) => (
                  <ServicesReveal
                    key={capability}
                    as="li"
                    delay={index * (service.layout === "dense" ? 50 : 65)}
                    distance={service.layout === "dense" ? 10 : 14}
                    duration={460}
                    className={cn(
                      "flex min-h-14 items-center border-b py-3 pr-4 text-sm font-semibold",
                      isLight ? "border-bg/20" : "border-line",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mr-3 h-px w-4 shrink-0",
                        isLight ? "bg-bg/35" : "bg-accent",
                      )}
                    />
                    {capability}
                  </ServicesReveal>
                ))}
              </ul>
            </div>

            <ServicesReveal
              delay={80}
              distance={16}
              className={cn(
                "border-l-2 pl-5",
                isLight ? "border-bg/35" : "border-accent",
              )}
            >
              <h3 className={isLight ? "text-bg/55" : "text-muted"}>
                {service.fitHeading}
              </h3>
              <p className="mt-3 max-w-xl text-base leading-7">
                {service.fitBody}
              </p>
            </ServicesReveal>

            <ServicesReveal delay={140} distance={12}>
              <StartProjectButton
                variant={isLight ? "ghost" : "primary"}
                className={
                  isLight
                    ? "border-bg/35 bg-transparent !text-bg hover:border-bg hover:!text-bg active:border-bg active:!text-bg"
                    : undefined
                }
              >
                {service.cta}
              </StartProjectButton>
            </ServicesReveal>
          </div>

          <div className="min-w-0 space-y-10">
            <ServicesReveal
              variant={isReversed ? "left" : "right"}
              delay={isReversed ? 0 : 100}
              distance={service.layout === "dense" ? 14 : 24}
              duration={720}
            >
              <ServiceVisual preset={service.visualPreset} light={isLight} />
            </ServicesReveal>
            <RelatedWork entries={service.relatedProjects} light={isLight} />
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { LinkButton } from "@/components/primitives/link-button";
import { StartProjectButton } from "@/components/primitives/start-project-button";
import { ServiceChapter } from "@/components/services/service-chapter";
import { ServicesReveal } from "@/components/services/services-reveal";
import { services } from "@/data/services";

const description =
  "Explore RushiCo services across premium websites, Shopify and e-commerce, custom digital systems, and AI-assisted product workflows.";

export const metadata: Metadata = {
  title: "Services | RushiCo",
  description,
  openGraph: {
    title: "RushiCo Services — Websites, Commerce, and Digital Systems",
    description,
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-24">
        <div className="grid gap-7 lg:grid-cols-[0.55fr_1.45fr]">
          <ServicesReveal
            as="p"
            eager
            duration={520}
            className="text-xs font-semibold uppercase text-accent"
          >
            Services
          </ServicesReveal>
          <div>
            <ServicesReveal eager variant="mask" delay={70} duration={720}>
              <h1 className="max-w-6xl text-5xl font-semibold leading-[0.9] text-text sm:text-7xl lg:text-[6.5rem]">
                From the public site to the system behind it.
              </h1>
            </ServicesReveal>
            <ServicesReveal
              as="p"
              eager
              delay={150}
              distance={18}
              className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg"
            >
              RushiCo builds sharp websites, commerce experiences, and focused
              digital systems around what a business actually needs to show,
              sell, or operate.
            </ServicesReveal>
            <ServicesReveal
              eager
              delay={220}
              distance={14}
              className="mt-8 flex flex-wrap gap-3"
            >
              <StartProjectButton>Start a Project</StartProjectButton>
              <LinkButton href="/work" variant="ghost">
                View Work
              </LinkButton>
            </ServicesReveal>
          </div>
        </div>

        <ServicesReveal
          eager
          delay={300}
          duration={700}
          distance={12}
          className="services-hero-visual relative mt-16 h-24 overflow-hidden border-y border-line sm:mt-24 sm:h-32"
        >
          <div aria-hidden="true" className="absolute inset-0">
            <div className="services-hero-line services-hero-line--vertical absolute inset-y-0 left-[18%] w-px bg-line" />
            <div className="services-hero-line services-hero-line--vertical absolute inset-y-0 left-[47%] w-px bg-line" />
            <div className="services-hero-line services-hero-line--vertical absolute inset-y-0 right-[18%] w-px bg-line" />
            <div className="services-hero-line services-hero-line--horizontal absolute left-[47%] top-1/2 h-px w-[35%] bg-line" />
            <span className="services-hero-point absolute left-[calc(47%-0.3rem)] top-[calc(50%-0.3rem)] size-2.5 rounded-full bg-accent" />
          </div>
        </ServicesReveal>
      </section>

      <nav
        aria-label="Services on this page"
        className="mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8 sm:pb-14"
      >
        <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServicesReveal
              key={service.slug}
              as="li"
              delay={index * 70}
              distance={14}
              duration={500}
              className="border-b border-line lg:border-r lg:last:border-r-0"
            >
              <a
                href={`#${service.slug}`}
                className="services-index-link group relative flex min-h-16 items-center gap-3 overflow-hidden px-3 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
              >
                <span className="services-index-number text-xs font-semibold text-accent transition duration-300">
                  {service.number}
                </span>
                <span className="text-sm font-semibold leading-5 text-text transition group-hover:text-accent group-active:text-accent">
                  {service.title}
                </span>
              </a>
            </ServicesReveal>
          ))}
        </ol>
      </nav>

      {services.map((service) => (
        <ServiceChapter key={service.slug} service={service} />
      ))}

      <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[0.55fr_1.45fr]">
          <ServicesReveal
            as="p"
            duration={500}
            className="text-xs font-semibold uppercase text-accent"
          >
            Start with the problem
          </ServicesReveal>
          <div>
            <ServicesReveal variant="mask" delay={50}>
              <h2 className="services-transition-heading max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl">
                Not every project fits neatly into one lane.
              </h2>
            </ServicesReveal>
            <ServicesReveal
              as="p"
              delay={120}
              distance={16}
              className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg"
            >
              Some builds combine the public website, the commerce experience,
              and the system behind it. Start with the business problem and
              RushiCo can help shape the right direction.
            </ServicesReveal>
            <ServicesReveal
              delay={190}
              distance={12}
              className="mt-8 flex flex-wrap gap-3"
            >
              <StartProjectButton>Start a Project</StartProjectButton>
              <LinkButton href="/work" variant="ghost">
                View Work
              </LinkButton>
            </ServicesReveal>
          </div>
        </div>
      </section>
    </>
  );
}

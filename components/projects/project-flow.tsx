import type { ProjectJourneyModule } from "@/data/projects";
import { ProjectReveal } from "@/components/projects/project-reveal";

type ProjectFlowProps = {
  module: ProjectJourneyModule;
};

export function ProjectFlow({ module }: ProjectFlowProps) {
  const headingId = `${module.id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24"
    >
      <ProjectReveal className="grid min-w-0 gap-6 lg:grid-cols-[0.55fr_1.45fr]">
        <p className="text-xs font-semibold uppercase text-[var(--project-text-accent)]">
          {module.label}
        </p>
        <div className="min-w-0">
          <h2
            id={headingId}
            className="max-w-5xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl"
          >
            {module.heading}
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-7 text-muted sm:text-lg">
            {module.intro}
          </p>
        </div>
      </ProjectReveal>

      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-0 hidden h-px bg-[var(--project-color)]/40 lg:block"
        />
        <ol className="grid min-w-0 gap-0 sm:grid-cols-2 lg:grid-cols-5">
          {module.steps.map((step, index) => (
            <li
              key={step.title}
              className="min-w-0 border-t border-line py-6 sm:px-5 sm:first:pl-0 lg:border-t-0 lg:px-5 lg:first:pl-0 lg:last:pr-0"
            >
              <ProjectReveal delay={index % 3 === 0 ? "none" : "short"}>
                <span className="text-xs font-semibold text-[var(--project-text-accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-2xl font-semibold leading-tight text-text">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted">{step.body}</p>
              </ProjectReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

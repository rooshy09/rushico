import { projects } from "@/data/projects";
import { ProjectRow } from "@/components/primitives/project-row";

export function FeaturedWork() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="mb-10 grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
        <p className="text-xs font-semibold uppercase text-accent">Featured work</p>
        <div>
          <h2 className="max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl">
            Selected work across commerce, platforms, and digital systems.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            A focused set of digital builds spanning storefronts, service
            workflows, and custom operating systems.
          </p>
        </div>
      </div>
      <div>
        {projects.map((project) => (
          <ProjectRow
            key={project.slug}
            project={project}
            ctaLabel="View project"
            variant="homepage"
          />
        ))}
      </div>
    </section>
  );
}

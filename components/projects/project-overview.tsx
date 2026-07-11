import type { Project, ProjectDetail } from "@/data/projects";
import { ProjectReveal } from "@/components/projects/project-reveal";

type ProjectOverviewProps = {
  project: Project;
  detail: ProjectDetail;
};

export function ProjectOverview({ project, detail }: ProjectOverviewProps) {
  const headingId = `${project.slug}-overview-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto grid w-full max-w-7xl min-w-0 gap-10 border-t border-line px-5 py-16 sm:px-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20 lg:py-24"
    >
      <ProjectReveal className="min-w-0">
        <p className="text-xs font-semibold uppercase text-[var(--project-text-accent)]">
          Overview
        </p>
        <h2
          id={headingId}
          className="mt-6 max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl"
        >
          {detail.overview.heading}
        </h2>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          {detail.overview.body}
        </p>
      </ProjectReveal>

      <ProjectReveal delay="short" className="min-w-0 border-t border-line pt-6">
        <p className="text-xs font-semibold uppercase text-muted">RushiCo role</p>
        <p className="mt-5 text-xl font-semibold leading-7 text-text">
          {detail.roleSummary}
        </p>
        <p className="mt-8 text-xs font-semibold uppercase text-muted">
          Project areas
        </p>
        <ul className="mt-4 space-y-3 text-sm text-text">
          {(detail.projectAreas ?? project.categories).map((area) => (
            <li key={area} className="border-b border-line pb-3">
              {area}
            </li>
          ))}
        </ul>
      </ProjectReveal>
    </section>
  );
}

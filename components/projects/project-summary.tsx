import type { Project, ProjectDetail } from "@/data/projects";
import { ProjectReveal } from "@/components/projects/project-reveal";

type ProjectSummaryProps = {
  project: Project;
  detail: ProjectDetail;
};

export function ProjectSummary({ project, detail }: ProjectSummaryProps) {
  const headingId = `${project.slug}-summary-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto grid w-full max-w-7xl min-w-0 gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20 lg:py-28"
    >
      <ProjectReveal className="min-w-0">
        <p className="text-xs font-semibold uppercase text-[var(--project-text-accent)]">
          Project summary
        </p>
        <h2
          id={headingId}
          className="mt-6 max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl"
        >
          {detail.closing.heading}
        </h2>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          {detail.closing.body}
        </p>
      </ProjectReveal>

      <ProjectReveal delay="short" className="min-w-0 border-t border-line pt-6">
        <p className="text-xs font-semibold uppercase text-muted">RushiCo role</p>
        <p className="mt-5 text-lg font-semibold leading-7 text-text">
          {detail.roleSummary}
        </p>
        {detail.roleItems ? (
          <ul className="mt-6 space-y-3 text-sm text-muted">
            {detail.roleItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </ProjectReveal>
    </section>
  );
}

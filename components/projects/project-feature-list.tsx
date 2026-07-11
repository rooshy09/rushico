import type { Project, ProjectDetail } from "@/data/projects";
import { ProjectReveal } from "@/components/projects/project-reveal";

type ProjectFeatureListProps = {
  project: Project;
  detail: ProjectDetail;
};

export function ProjectFeatureList({ project, detail }: ProjectFeatureListProps) {
  const headingId = `${project.slug}-features-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto w-full max-w-7xl min-w-0 px-5 py-16 sm:px-8 lg:py-24"
    >
      <ProjectReveal className="grid min-w-0 gap-6 lg:grid-cols-[0.55fr_1.45fr]">
        <p className="text-xs font-semibold uppercase text-[var(--project-text-accent)]">
          Experience areas
        </p>
        <h2
          id={headingId}
          className="max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl"
        >
          {detail.keyFeaturesHeading}
        </h2>
      </ProjectReveal>

      <ol className="mt-12 border-b border-line">
        {detail.keyFeatures.map((feature, index) => (
          <li key={feature.title} className="border-t border-line py-7 sm:py-9">
            <ProjectReveal
              delay={index % 2 === 0 ? "none" : "short"}
              className="grid min-w-0 gap-5 sm:grid-cols-[0.22fr_0.68fr_1.1fr] sm:items-start"
            >
              <span className="text-xs font-semibold text-[var(--project-text-accent)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-2xl font-semibold leading-tight text-text sm:text-3xl">
                {feature.title}
              </h3>
              <p className="max-w-2xl text-base leading-7 text-muted">
                {feature.body}
              </p>
            </ProjectReveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

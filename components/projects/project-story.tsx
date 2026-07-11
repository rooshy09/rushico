import type { Project, ProjectDetail } from "@/data/projects";
import { ProjectReveal } from "@/components/projects/project-reveal";

type ProjectStoryProps = {
  project: Project;
  detail: ProjectDetail;
};

export function ProjectStory({ project, detail }: ProjectStoryProps) {
  const opportunityId = `${project.slug}-opportunity-heading`;
  const contributionId = `${project.slug}-contribution-heading`;

  return (
    <section
      aria-label={`${project.name} opportunity and contribution`}
      className="mx-auto grid w-full max-w-7xl min-w-0 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-24"
    >
      <ProjectReveal className="min-w-0 border-t border-line pt-7">
        <h2
          id={opportunityId}
          className="text-3xl font-semibold leading-tight text-text sm:text-5xl"
        >
          {detail.opportunity.heading}
        </h2>
        <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg">
          {detail.opportunity.body}
        </p>
      </ProjectReveal>

      <ProjectReveal
        delay="short"
        className="min-w-0 border-t border-[var(--project-color)] pt-7"
      >
        <h2
          id={contributionId}
          className="text-3xl font-semibold leading-tight text-text sm:text-5xl"
        >
          {detail.contribution.heading}
        </h2>
        <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:text-lg">
          {detail.contribution.body}
        </p>
      </ProjectReveal>
    </section>
  );
}

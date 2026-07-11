import type { Project, ProjectDetail } from "@/data/projects";
import { Badge } from "@/components/primitives/badge";
import { LinkButton } from "@/components/primitives/link-button";
import { ProjectReveal } from "@/components/projects/project-reveal";
import { ProjectVisualRenderer } from "@/components/projects/project-visual-renderer";

type ProjectHeroProps = {
  project: Project;
  detail: ProjectDetail;
};

export function ProjectHero({ project, detail }: ProjectHeroProps) {
  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20">
      <ProjectReveal>
        <LinkButton href="/work" variant="line">
          <span aria-hidden="true">←</span> Back to Work
        </LinkButton>
      </ProjectReveal>

      <div className="mt-14 grid min-w-0 gap-7 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12">
        <ProjectReveal delay="short" className="min-w-0">
          <p className="text-xs font-semibold uppercase text-[var(--project-text-accent)]">
            {detail.hero.label}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          {detail.year ? (
            <p className="mt-6 text-sm text-muted">{detail.year}</p>
          ) : null}
        </ProjectReveal>

        <div className="min-w-0">
          <ProjectReveal>
            <h1 className="break-words text-[clamp(4rem,12vw,10rem)] font-semibold leading-[0.82] tracking-[-0.055em] text-text">
              {project.name}
            </h1>
          </ProjectReveal>
          <ProjectReveal delay="short">
            <p className="mt-9 max-w-4xl text-3xl font-semibold leading-[1.02] text-text sm:text-5xl lg:text-6xl">
              {detail.hero.headline}
            </p>
          </ProjectReveal>
          {detail.externalUrl ? (
            <div className="mt-8">
              <LinkButton href={detail.externalUrl} variant="line">
                {detail.externalLabel ?? "Visit project"}
                <span aria-hidden="true">↗</span>
              </LinkButton>
            </div>
          ) : null}
        </div>
      </div>

      <ProjectVisualRenderer
        modules={[detail.hero.visual]}
        preset={detail.theme.placeholderPreset}
        hero
      />
    </section>
  );
}

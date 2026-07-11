import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/primitives/badge";
import { LinkButton } from "@/components/primitives/link-button";
import { ProjectNavigation } from "@/components/projects/project-navigation";
import { ProjectPlaceholder } from "@/components/projects/project-placeholder";

type ProjectFoundationPageProps = {
  project: Project;
  previous: Project;
  next: Project;
};

export function ProjectFoundationPage({
  project,
  previous,
  next,
}: ProjectFoundationPageProps) {
  const projectTheme = {
    "--project-color": project.accent,
    "--project-soft": project.accentSoft,
    "--project-foreground": project.accentForeground,
  } as CSSProperties;

  return (
    <article style={projectTheme} className="min-w-0 overflow-clip">
      <section className="mx-auto w-full max-w-7xl min-w-0 px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-20">
        <LinkButton href="/work" variant="line">
          <span aria-hidden="true">←</span> Back to Work
        </LinkButton>

        <div className="mt-14 grid min-w-0 gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase text-[var(--project-color)]">
              Selected work
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <h1 className="break-words text-[clamp(3.4rem,10vw,8.5rem)] font-semibold leading-[0.84] tracking-[-0.045em] text-text">
              {project.name}
            </h1>
            <p className="mt-8 max-w-4xl text-2xl font-semibold leading-tight text-text sm:text-4xl lg:text-5xl">
              {project.summary}
            </p>
          </div>
        </div>

        <div className="mt-12 min-w-0 sm:mt-16">
          <ProjectPlaceholder
            variant="hero"
            preset="editorial"
            className="min-h-[25rem] sm:min-h-[34rem] lg:min-h-[38rem]"
          />
        </div>
      </section>

      <section
        aria-labelledby={`${project.slug}-public-overview`}
        className="mx-auto grid w-full max-w-7xl min-w-0 gap-7 border-t border-line px-5 py-16 sm:px-8 lg:grid-cols-[0.55fr_1.45fr] lg:py-24"
      >
        <p className="text-xs font-semibold uppercase text-[var(--project-color)]">
          Project overview
        </p>
        <div className="min-w-0">
          <h2
            id={`${project.slug}-public-overview`}
            className="text-4xl font-semibold leading-[0.95] text-text sm:text-6xl"
          >
            Project overview
          </h2>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            {project.overview}
          </p>
        </div>
      </section>

      <ProjectNavigation previous={previous} next={next} />
    </article>
  );
}

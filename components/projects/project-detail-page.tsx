import type { CSSProperties } from "react";
import type { Project, ProjectDetail } from "@/data/projects";
import { ProjectFeatureList } from "@/components/projects/project-feature-list";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectNavigation } from "@/components/projects/project-navigation";
import { ProjectOverview } from "@/components/projects/project-overview";
import { ProjectStory } from "@/components/projects/project-story";
import { ProjectSummary } from "@/components/projects/project-summary";
import { ProjectVisualRenderer } from "@/components/projects/project-visual-renderer";

type ProjectDetailPageProps = {
  project: Project;
  detail: ProjectDetail;
  previous: Project;
  next: Project;
};

export function ProjectDetailPage({
  project,
  detail,
  previous,
  next,
}: ProjectDetailPageProps) {
  const projectTheme = {
    "--project-color": detail.theme.accent,
    "--project-soft": detail.theme.accentSoft,
    "--project-foreground": detail.theme.foreground,
    "--project-soft-foreground":
      detail.theme.softForeground ?? detail.theme.foreground,
    "--project-text-accent": detail.theme.textAccent ?? detail.theme.accent,
  } as CSSProperties;

  return (
    <article style={projectTheme} className="min-w-0 overflow-clip">
      <ProjectHero project={project} detail={detail} />
      <ProjectOverview project={project} detail={detail} />
      <ProjectStory project={project} detail={detail} />
      <ProjectFeatureList project={project} detail={detail} />
      <ProjectVisualRenderer
        modules={detail.visualModules}
        preset={detail.theme.placeholderPreset}
      />
      <ProjectSummary project={project} detail={detail} />
      <ProjectNavigation previous={previous} next={next} />
    </article>
  );
}

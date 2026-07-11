import type {
  ProjectDetail,
  ProjectVisualModule,
} from "@/data/projects";
import { ProjectFlow } from "@/components/projects/project-flow";
import { ProjectMedia } from "@/components/projects/project-media";
import { ProjectReveal } from "@/components/projects/project-reveal";
import { cn } from "@/lib/utils";

type ProjectVisualRendererProps = {
  modules: ProjectVisualModule[];
  preset: ProjectDetail["theme"]["placeholderPreset"];
  hero?: boolean;
};

export function ProjectVisualRenderer({
  modules,
  preset,
  hero = false,
}: ProjectVisualRendererProps) {
  return modules.map((module) => {
    if (module.type === "showcase") {
      return (
        <ProjectReveal
          key={module.id}
          className={cn(
            "min-w-0",
            hero
              ? "mt-10 sm:mt-14 lg:mt-16"
              : "mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24",
          )}
        >
          <ProjectMedia
            visual={module.visual}
            preset={preset}
            className="min-h-[25rem] sm:min-h-[34rem] lg:min-h-[42rem]"
            sizes="(min-width: 1280px) 1280px, 100vw"
          />
        </ProjectReveal>
      );
    }

    if (module.type === "gallery") {
      return (
        <section
          key={module.id}
          aria-label={module.label}
          className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24"
        >
          <div className="grid min-w-0 gap-4 lg:grid-cols-[1.58fr_0.72fr] lg:gap-5">
            <ProjectReveal className="min-w-0">
              <ProjectMedia
                visual={module.lead}
                preset={preset}
                className="min-h-[26rem] sm:min-h-[38rem] lg:min-h-[48rem]"
                sizes="(min-width: 1024px) 62vw, 100vw"
              />
            </ProjectReveal>
            <div className="grid min-w-0 grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-5">
              {module.supporting.map((visual, index) => (
                <ProjectReveal
                  key={`${module.id}-${visual.placeholder}`}
                  delay={index === 0 ? "short" : "medium"}
                  className="min-w-0"
                >
                  <ProjectMedia
                    visual={visual}
                    preset={preset}
                    index={index}
                    className="min-h-56 sm:min-h-72 lg:min-h-0 lg:aspect-square"
                    sizes="(min-width: 1024px) 28vw, 50vw"
                  />
                </ProjectReveal>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (module.type === "split") {
      const headingId = `${module.id}-heading`;

      return (
        <section
          key={module.id}
          aria-labelledby={headingId}
          className="mx-auto grid w-full max-w-7xl min-w-0 gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-stretch lg:gap-5 lg:py-24"
        >
          <ProjectReveal
            className={cn(
              "flex min-w-0 flex-col justify-between border-t border-line py-8 lg:min-h-[36rem] lg:p-10",
              module.mediaSide === "left" && "lg:order-2",
            )}
          >
            <p className="text-xs font-semibold uppercase text-[var(--project-text-accent)]">
              {module.label}
            </p>
            <div>
              <h2
                id={headingId}
                className="max-w-2xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl"
              >
                {module.heading}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
                {module.body}
              </p>
            </div>
          </ProjectReveal>
          <ProjectReveal
            delay="short"
            className={cn(
              "min-w-0",
              module.mediaSide === "left" && "lg:order-1",
            )}
          >
            <ProjectMedia
              visual={module.visual}
              preset={preset}
              className="min-h-[28rem] lg:min-h-[36rem]"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </ProjectReveal>
        </section>
      );
    }

    if (module.type === "mobile-group") {
      const headingId = `${module.id}-heading`;

      return (
        <section
          key={module.id}
          aria-labelledby={headingId}
          className="my-16 bg-surface py-16 sm:my-20 sm:py-20 lg:my-24 lg:py-24"
        >
          <div className="mx-auto grid w-full max-w-7xl min-w-0 gap-12 px-5 sm:px-8 lg:grid-cols-[0.65fr_1.35fr] lg:items-end">
            <ProjectReveal className="min-w-0">
              <p className="text-xs font-semibold uppercase text-[var(--project-text-accent)]">
                {module.label}
              </p>
              <h2
                id={headingId}
                className="mt-6 max-w-2xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl"
              >
                {module.heading}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
                {module.body}
              </p>
            </ProjectReveal>
            <div className="grid min-w-0 grid-cols-2 items-end gap-3 sm:grid-cols-3 sm:gap-5">
              {module.visuals.map((visual, index) => (
                <ProjectReveal
                  key={`${module.id}-${index}`}
                  delay={index === 0 ? "none" : index === 1 ? "short" : "medium"}
                  className={cn(
                    "min-w-0",
                    index === 2 && "col-span-2 mx-auto w-1/2 sm:col-span-1 sm:mx-0 sm:w-auto",
                  )}
                >
                  <ProjectMedia
                    visual={visual}
                    preset={preset}
                    index={index}
                    className={cn(
                      "aspect-[9/16] min-h-0 border border-line",
                      index === 1 && "sm:-translate-y-8",
                    )}
                    sizes="(min-width: 1024px) 18vw, 40vw"
                  />
                </ProjectReveal>
              ))}
            </div>
          </div>
        </section>
      );
    }

    return <ProjectFlow key={module.id} module={module} />;
  });
}

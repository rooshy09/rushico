import Link from "next/link";
import type { CSSProperties } from "react";
import type { RelatedServiceProject } from "@/data/services";
import { projects } from "@/data/projects";
import { ServicesReveal } from "@/components/services/services-reveal";

type RelatedWorkProps = {
  entries: RelatedServiceProject[];
  light?: boolean;
};

export function RelatedWork({ entries, light = false }: RelatedWorkProps) {
  const related = entries.flatMap((entry) => {
    const project = projects.find(
      (candidate) => candidate.slug === entry.slug && candidate.detail,
    );

    return project ? [{ project, description: entry.description }] : [];
  });

  if (related.length === 0) {
    return null;
  }

  return (
    <div>
      <ServicesReveal delay={80} distance={12}>
        <h3 className={light ? "text-bg/55" : "text-muted"}>Relevant work</h3>
      </ServicesReveal>
      <div className={light ? "mt-4 border-t border-bg/20" : "mt-4 border-t border-line"}>
        {related.map(({ project, description }, index) => (
          <ServicesReveal key={project.slug} delay={130 + index * 75} distance={14}>
            <Link
              href={project.href}
              className={
                light
                  ? "service-related-link group grid min-h-28 gap-3 border-b border-bg/20 py-5 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bg sm:grid-cols-[0.7fr_1.3fr]"
                  : "service-related-link group grid min-h-28 gap-3 border-b border-line py-5 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:grid-cols-[0.7fr_1.3fr]"
              }
              style={{ "--related-accent": project.accent } as CSSProperties}
            >
              <span className="flex items-start gap-2 text-xl font-semibold">
                <span
                  aria-hidden="true"
                  className="mt-2 size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: project.accent }}
                />
                {project.name}
              </span>
              <span
                className={
                  light
                    ? "text-sm leading-6 text-bg/65 transition group-hover:text-bg group-active:text-bg"
                    : "text-sm leading-6 text-muted transition group-hover:text-text group-active:text-text"
                }
              >
                {description}{" "}
                <span
                  aria-hidden="true"
                  className="service-related-arrow inline-block transition-transform duration-300"
                >
                  ↗
                </span>
              </span>
            </Link>
          </ServicesReveal>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ProjectRow } from "@/components/primitives/project-row";
import {
  projectFilters,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

type WorkFilter = ProjectCategory | "All";

export function WorkIndex() {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>("All");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  function selectFilter(filter: WorkFilter) {
    setActiveFilter(filter);
    setExpandedSlug(null);
  }

  return (
    <section aria-labelledby="work-projects-heading" className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
      <div className="border-y border-line py-4 sm:py-5">
        <h2 id="work-projects-heading" className="sr-only">
          Selected projects
        </h2>
        <div
          role="group"
          aria-label="Filter projects by category"
          className="-mx-5 flex max-w-[calc(100vw)] gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:max-w-none sm:flex-wrap sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {projectFilters.map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => selectFilter(filter)}
                className={cn(
                  "min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  isActive
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-line bg-surface/55 text-muted hover:border-accent/70 hover:text-text active:border-accent/70 active:text-text",
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite" className="pt-3">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectRow
              key={project.slug}
              project={project}
              variant="work"
              isExpanded={expandedSlug === project.slug}
              onExpandedChange={(isExpanded) =>
                setExpandedSlug(isExpanded ? project.slug : null)
              }
            />
          ))
        ) : (
          <div className="flex min-h-72 flex-col items-start justify-center border-b border-line py-14">
            <p className="text-3xl font-semibold leading-tight text-text sm:text-5xl">
              No projects in this category yet.
            </p>
            <button
              type="button"
              onClick={() => selectFilter("All")}
              className="mt-7 min-h-11 touch-manipulation border-b border-accent text-sm font-semibold text-accent transition hover:border-text hover:text-text active:border-text active:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              View all work
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

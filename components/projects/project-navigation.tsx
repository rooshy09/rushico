import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectNavigationProps = {
  previous: Project;
  next: Project;
};

export function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  return (
    <nav
      aria-label="Project navigation"
      className="mx-auto w-full max-w-7xl min-w-0 px-5 pb-20 pt-8 sm:px-8 lg:pb-28"
    >
      <div className="grid min-w-0 gap-4 lg:grid-cols-[1.35fr_0.65fr]">
        <Link
          href={next.href}
          aria-label={`Next project: ${next.name}`}
          className="group order-1 flex min-h-64 min-w-0 touch-manipulation flex-col justify-between bg-[var(--project-color)] p-6 text-[var(--project-foreground)] transition hover:bg-[var(--project-soft)] hover:text-[var(--project-soft-foreground)] active:bg-[var(--project-soft)] active:text-[var(--project-soft-foreground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--project-foreground)] sm:p-8"
        >
          <span className="text-xs font-semibold uppercase">Next project</span>
          <span className="flex min-w-0 items-end justify-between gap-5">
            <span className="break-words text-4xl font-semibold leading-none sm:text-6xl">
              {next.name}
            </span>
            <span
              aria-hidden="true"
              className="text-3xl transition group-hover:translate-x-1 group-active:translate-x-1"
            >
              →
            </span>
          </span>
        </Link>

        <Link
          href={previous.href}
          aria-label={`Previous project: ${previous.name}`}
          className="group order-2 flex min-h-52 min-w-0 touch-manipulation flex-col justify-between border border-line bg-surface p-6 text-text transition hover:border-[var(--project-color)] active:border-[var(--project-color)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--project-color)] sm:p-8 lg:min-h-64"
        >
          <span className="text-xs font-semibold uppercase text-muted">
            Previous project
          </span>
          <span className="flex min-w-0 items-end justify-between gap-5">
            <span className="break-words text-3xl font-semibold leading-none sm:text-4xl">
              {previous.name}
            </span>
            <span
              aria-hidden="true"
              className="text-2xl transition group-hover:-translate-x-1 group-active:-translate-x-1"
            >
              ←
            </span>
          </span>
        </Link>
      </div>

      <Link
        href="/work"
        aria-label="Back to all work"
        className="mt-7 inline-flex min-h-11 touch-manipulation items-center border-b border-line text-sm font-semibold text-text transition hover:border-[var(--project-text-accent)] hover:text-[var(--project-text-accent)] active:border-[var(--project-text-accent)] active:text-[var(--project-text-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-text-accent)]"
      >
        Back to Work
      </Link>
    </nav>
  );
}

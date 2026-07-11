"use client";

import { LinkButton } from "@/components/primitives/link-button";
import { cn } from "@/lib/utils";

type FinalCtaProps = {
  onStartProject: (trigger: HTMLElement) => void;
  className?: string;
  primaryHref?: string;
  primaryEyebrow?: string;
  primaryLabel?: string;
};

export function FinalCta({
  onStartProject,
  className,
  primaryHref = "/work",
  primaryEyebrow = "Selected work",
  primaryLabel = "View Work",
}: FinalCtaProps) {
  return (
    <footer
      className={cn(
        "fixed inset-x-0 bottom-0 z-0 flex h-[46rem] flex-col overflow-hidden border-t border-line bg-bg px-5 py-6 sm:px-8 lg:h-[34rem]",
        className,
      )}
    >
      <div className="mx-auto grid max-w-7xl gap-3 lg:grid-cols-[0.55fr_1.45fr]">
        <LinkButton
          href={primaryHref}
          variant="ghost"
          className="min-h-56 items-start justify-between rounded-none p-6 text-left focus-visible:outline-offset-[-4px]"
        >
          <span className="flex h-full flex-col justify-between">
            <span className="text-xs uppercase text-muted">{primaryEyebrow}</span>
            <span className="text-3xl text-text">{primaryLabel}</span>
          </span>
        </LinkButton>
        <button
          type="button"
          onClick={(event) => onStartProject(event.currentTarget)}
          className="group min-h-56 touch-manipulation border border-line bg-accent p-6 text-left text-bg transition hover:bg-text active:bg-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-bg"
        >
          <span className="flex h-full flex-col justify-between">
            <span className="text-xs font-semibold uppercase">Get in touch</span>
            <span className="flex items-end justify-between gap-6">
              <span className="text-5xl font-semibold leading-none sm:text-7xl">
                Start a Project
              </span>
              <span className="text-3xl transition group-hover:translate-x-1 group-active:translate-x-1">→</span>
            </span>
          </span>
        </button>
      </div>
      <div className="mx-auto mt-6 w-full max-w-7xl border-t border-line pt-6">
        <p className="text-[18vw] font-semibold leading-none text-text/10 sm:text-[12vw] lg:text-[9rem]">
          RushiCo
        </p>
        <div className="mt-5 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>Independent digital studio.</span>
          <span>2026 RushiCo.</span>
        </div>
      </div>
    </footer>
  );
}

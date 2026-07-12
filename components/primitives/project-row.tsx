"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import type { Project, ProjectPreviewImage } from "@/data/projects";
import { Badge } from "@/components/primitives/badge";
import { LinkButton } from "@/components/primitives/link-button";
import { cn } from "@/lib/utils";

type ProjectRowProps = {
  project: Project;
  ctaLabel?: string;
  variant?: "homepage" | "work";
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
};

export function ProjectRow({
  project,
  ctaLabel = "View Project",
  variant = "homepage",
  isExpanded: controlledIsExpanded,
  onExpandedChange,
}: ProjectRowProps) {
  const [internalIsExpanded, setInternalIsExpanded] = useState(false);
  const lastPointerTypeRef = useRef<string | null>(null);
  const isExpanded = controlledIsExpanded ?? internalIsExpanded;
  const detailsId = `${variant}-${project.slug}-details`;

  function setExpanded(nextValue: boolean) {
    if (controlledIsExpanded === undefined) {
      setInternalIsExpanded(nextValue);
    }

    onExpandedChange?.(nextValue);
  }

  function previewOnDesktop() {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    setExpanded(true);
  }

  function endDesktopPreview() {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setExpanded(false);
    }
  }

  const projectTheme = {
    "--project-color": project.accent,
    "--project-soft": project.accentSoft,
    "--project-foreground": project.accentForeground,
  } as CSSProperties;

  return (
    <article
      className={cn(
        "group border-t border-line last:border-b",
        isExpanded && "border-transparent",
      )}
      style={projectTheme}
      onMouseEnter={previewOnDesktop}
      onMouseLeave={endDesktopPreview}
    >
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={detailsId}
        onPointerDown={(event) => {
          lastPointerTypeRef.current = event.pointerType;
        }}
        onClick={(event) => {
          const isPointerClick = event.detail > 0;
          const pointerType = lastPointerTypeRef.current;
          const hasHoverPointer = window.matchMedia(
            "(hover: hover) and (pointer: fine)",
          ).matches;
          lastPointerTypeRef.current = null;

          if (isPointerClick && pointerType === "mouse" && hasHoverPointer) {
            return;
          }

          setExpanded(!isExpanded);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setExpanded(!isExpanded);
          }
        }}
        className={cn(
          "grid w-full min-w-0 touch-manipulation gap-5 py-6 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent lg:grid-cols-[0.72fr_1.18fr_0.82fr] lg:items-start",
          variant === "work" && "sm:py-8 lg:py-9",
          isExpanded && "bg-[var(--project-color)] px-5 text-[var(--project-foreground)] sm:px-7",
        )}
      >
        <span
          className={cn(
            "text-3xl font-semibold leading-none transition duration-200 sm:text-4xl",
            variant === "work" && "sm:text-5xl",
            isExpanded
              ? "text-[var(--project-foreground)]"
              : "text-text group-hover:text-accent group-active:text-accent",
          )}
        >
          {project.name}
        </span>
        <span
          className={cn(
            "max-w-2xl text-sm leading-6 sm:text-base",
            variant === "work" && "sm:leading-7",
            isExpanded ? "text-[var(--project-foreground)] opacity-70" : "text-muted",
          )}
        >
          {project.summary}
        </span>
        <span className="flex flex-wrap gap-2 lg:justify-end">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              className={cn(
                isExpanded &&
                  "!border-[color:color-mix(in_srgb,var(--project-foreground)_30%,transparent)] !bg-[color:color-mix(in_srgb,var(--project-foreground)_9%,transparent)] !text-[var(--project-foreground)]",
              )}
            >
              {tag}
            </Badge>
          ))}
        </span>
      </button>
      <div
        id={detailsId}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className={cn(
          "grid max-h-0 overflow-hidden bg-[var(--project-color)] opacity-0 transition-[max-height,opacity] duration-500 ease-out",
          isExpanded && "max-h-[90rem] opacity-100",
        )}
      >
        <div
          className={cn(
            "grid gap-7 px-5 pb-6 text-[var(--project-foreground)] sm:px-7 sm:pb-8 lg:grid-cols-[0.78fr_1.42fr] lg:gap-10",
            variant === "work" && "lg:pb-10",
          )}
        >
          <div className="flex flex-col justify-between gap-10 border-t border-[color:color-mix(in_srgb,var(--project-foreground)_24%,transparent)] pt-6">
            <p
              className={cn(
                "max-w-lg text-xl font-semibold leading-tight sm:text-2xl",
                variant === "work" && "lg:text-3xl",
              )}
            >
              {project.overview}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <LinkButton
                href={project.href}
                variant="line"
                className="border-[var(--project-foreground)] text-[var(--project-foreground)] hover:border-[var(--project-foreground)] hover:text-[var(--project-foreground)] active:border-[var(--project-foreground)] active:text-[var(--project-foreground)]"
              >
                {ctaLabel} <span aria-hidden="true">↗</span>
              </LinkButton>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="min-h-11 touch-manipulation text-sm font-semibold underline decoration-[color:color-mix(in_srgb,var(--project-foreground)_40%,transparent)] underline-offset-8 transition hover:decoration-[var(--project-foreground)] active:decoration-[var(--project-foreground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--project-foreground)]"
              >
                Close preview
              </button>
            </div>
          </div>
          <ProjectPreview project={project} detailed={variant === "work"} />
        </div>
      </div>
    </article>
  );
}

function ProjectPreview({ project, detailed }: { project: Project; detailed: boolean }) {
  const supportingImages = project.previewImages?.supporting?.slice(0, 2) ?? [];

  return (
    <div
      className={cn(
        "grid min-h-72 gap-3 sm:grid-cols-[1.55fr_0.8fr]",
        detailed && "lg:min-h-[27rem]",
      )}
    >
      <PreviewPanel
        project={project}
        image={project.previewImages?.primary}
        isPrimary
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
        <PreviewPanel project={project} image={supportingImages[0]} index={1} />
        <PreviewPanel project={project} image={supportingImages[1]} index={2} />
      </div>
    </div>
  );
}

function PreviewPanel({
  project,
  image,
  isPrimary = false,
  index = 0,
}: {
  project: Project;
  image?: ProjectPreviewImage;
  isPrimary?: boolean;
  index?: number;
}) {
  if (isPrimary && project.animatedPreview) {
    return (
      <video
        src={project.animatedPreview.src}
        poster={project.animatedPreview.poster}
        aria-label={project.animatedPreview.label}
        autoPlay
        loop
        muted
        playsInline
        className="h-full min-h-64 w-full object-cover"
      />
    );
  }

  if (image) {
    return (
      <div className="relative min-h-40 overflow-hidden bg-bg/85">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={isPrimary ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 22vw, 50vw"}
          className="object-cover"
        />
      </div>
    );
  }

  if (isPrimary) {
    return (
      <div aria-hidden="true" className="relative min-h-64 overflow-hidden bg-bg/90 p-5 shadow-2xl">
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(241,232,210,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(241,232,210,0.12)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="absolute -right-[8%] top-[14%] aspect-square w-[58%] rounded-full border border-[var(--project-soft)] opacity-80" />
        <div className="absolute -right-[1%] top-[25%] aspect-square w-[39%] rounded-full bg-[var(--project-color)] opacity-85 blur-[1px]" />
        <div className="relative flex h-full min-h-56 flex-col justify-between border border-text/15 p-5">
          <span className="size-3 rounded-full bg-[var(--project-soft)]" />
          <div>
            <div className="mb-3 h-px w-2/3 bg-text/35" />
            <div className="h-px w-1/3 bg-text/20" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative min-h-36 overflow-hidden border border-bg/15 bg-bg/80",
        index === 2 && "bg-bg/70",
      )}
    >
      {index === 1 ? (
        <>
          <div className="absolute left-[18%] top-[20%] h-[60%] w-px rotate-12 bg-[var(--project-soft)]" />
          <div className="absolute left-[40%] top-[10%] h-[80%] w-px rotate-12 bg-text/25" />
          <div className="absolute left-[62%] top-[20%] h-[60%] w-px rotate-12 bg-[var(--project-color)]" />
        </>
      ) : (
        <>
          <div className="absolute inset-[18%] rounded-full border border-text/20" />
          <div className="absolute inset-[32%] rounded-full border border-[var(--project-soft)]" />
          <div className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--project-soft)]" />
        </>
      )}
    </div>
  );
}

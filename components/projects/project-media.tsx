import Image from "next/image";
import type { ProjectDetail, ProjectVisual } from "@/data/projects";
import { ProjectPlaceholder } from "@/components/projects/project-placeholder";
import { ProjectVideo } from "@/components/projects/project-video";
import { cn } from "@/lib/utils";

type ProjectMediaProps = {
  visual: ProjectVisual;
  preset: ProjectDetail["theme"]["placeholderPreset"];
  className?: string;
  sizes?: string;
  index?: number;
};

export function ProjectMedia({
  visual,
  preset,
  className,
  sizes = "100vw",
  index,
}: ProjectMediaProps) {
  const media = visual.media;

  if (!media) {
    return (
      <ProjectPlaceholder
        variant={visual.placeholder}
        preset={preset}
        index={index}
        className={className}
      />
    );
  }

  const mediaElement =
    media.kind === "image" ? (
      media.width && media.height ? (
        <Image
          src={media.src}
          alt={media.decorative ? "" : media.alt}
          width={media.width}
          height={media.height}
          sizes={sizes}
          className="h-full w-full object-cover"
        />
      ) : (
        <Image
          src={media.src}
          alt={media.decorative ? "" : media.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      )
    ) : (
      <ProjectVideo media={media} className="h-full w-full object-cover" />
    );

  return (
    <figure className={cn("relative min-w-0 overflow-hidden", className)}>
      <div
        aria-hidden={media.decorative || undefined}
        className="relative h-full min-h-inherit"
      >
        {mediaElement}
      </div>
      {media.caption ? (
        <figcaption className="mt-3 text-sm leading-6 text-muted">
          {media.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

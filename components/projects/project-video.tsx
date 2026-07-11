"use client";

import { useEffect, useRef } from "react";
import type { ProjectMedia } from "@/data/projects";

type ProjectVideoProps = {
  media: ProjectMedia;
  className?: string;
};

export function ProjectVideo({ media, className }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isDecorative = media.decorative === true;

  useEffect(() => {
    const video = videoRef.current;

    if (!video || !isDecorative) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncPlayback() {
      if (!video) {
        return;
      }

      if (motionQuery.matches) {
        video.pause();
      } else {
        void video.play().catch(() => undefined);
      }
    }

    syncPlayback();
    motionQuery.addEventListener("change", syncPlayback);
    return () => motionQuery.removeEventListener("change", syncPlayback);
  }, [isDecorative]);

  return (
    <video
      ref={videoRef}
      src={media.src}
      poster={media.poster}
      aria-hidden={isDecorative || undefined}
      aria-label={isDecorative ? undefined : media.alt}
      controls={!isDecorative}
      loop={isDecorative}
      muted={isDecorative}
      playsInline
      tabIndex={isDecorative ? -1 : undefined}
      className={className}
    />
  );
}

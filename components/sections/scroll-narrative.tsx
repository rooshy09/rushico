"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type ScrollNarrativeProps = {
  text: string;
};

export function ScrollNarrative({ text }: ScrollNarrativeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const words = useMemo(() => text.split(" "), [text]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    if (motionQuery.matches) {
      setProgress(1);
      return;
    }

    function updateProgress() {
      const element = containerRef.current;

      if (!element) {
        return;
      }

      const rect = element.getBoundingClientRect();
      const start = window.innerHeight * 0.82;
      const end = window.innerHeight * 0.18;
      const nextProgress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
      setProgress(nextProgress);
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <div
        ref={containerRef}
        className="max-w-6xl text-4xl font-semibold leading-[1.02] text-text sm:text-6xl lg:text-7xl"
      >
        {words.map((word, index) => {
          const revealPoint = words.length === 1 ? 1 : index / (words.length - 1);
          const distance = progress - revealPoint;
          const opacity = reducedMotion ? 1 : Math.min(Math.max(0.3 + distance * 3.2, 0.3), 1);

          return (
            <span
              key={`${word}-${index}`}
              className="inline-block pr-[0.22em] transition-opacity duration-150"
              style={{ opacity }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </section>
  );
}

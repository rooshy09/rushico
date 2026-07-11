"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type ProjectRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: "none" | "short" | "medium";
};

const delayClasses = {
  none: "delay-0",
  short: "delay-75",
  medium: "delay-150",
};

export function ProjectReveal({
  children,
  className,
  delay = "none",
}: ProjectRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!element || reducedMotion || !("IntersectionObserver" in window)) {
      setIsReady(true);
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    setIsReady(true);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      data-project-reveal=""
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100",
        delayClasses[delay],
        isReady && !isVisible && "translate-y-5 opacity-0",
        (!isReady || isVisible) && "translate-y-0 opacity-100",
        className,
      )}
    >
      {children}
    </div>
  );
}

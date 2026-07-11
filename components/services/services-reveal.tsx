"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type RevealElement = "div" | "span" | "li" | "p";
type RevealVariant = "rise" | "fade" | "mask" | "left" | "right";
type RevealState = "pending" | "visible";

type ServicesRevealProps = {
  as?: RevealElement;
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
  eager?: boolean;
  variant?: RevealVariant;
};

export function ServicesReveal({
  as = "div",
  children,
  className,
  delay = 0,
  distance = 24,
  duration = 650,
  eager = false,
  variant = "rise",
}: ServicesRevealProps) {
  const elementRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<RevealState>(
    eager ? "visible" : "pending",
  );

  useEffect(() => {
    const element = elementRef.current;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (eager) {
      return;
    }

    if (
      !element ||
      motionQuery.matches ||
      !("IntersectionObserver" in window)
    ) {
      setState("visible");
      return;
    }

    const rect = element.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      setState("visible");
      return;
    }

    setState("pending");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setState("visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 },
    );

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setState("visible");
        observer.disconnect();
      }
    };

    observer.observe(element);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [eager]);

  const style = {
    "--services-reveal-delay": `${delay}ms`,
    "--services-reveal-distance": `${distance}px`,
    "--services-reveal-duration": `${duration}ms`,
  } as CSSProperties;

  return createElement(
    as,
    {
      ref: elementRef,
      className: cn(
        "services-reveal",
        eager && "services-reveal--eager",
        className,
      ),
      "data-services-reveal": variant,
      "data-state": state,
      style,
    },
    children,
  );
}

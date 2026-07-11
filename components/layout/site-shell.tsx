"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FinalCta } from "@/components/layout/final-cta";
import { MenuPanel } from "@/components/layout/menu-panel";
import { StartProjectModal } from "@/components/layout/start-project-modal";
import { TopControls } from "@/components/layout/top-controls";

type SiteShellProps = {
  children: React.ReactNode;
};

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const usesServicesCta =
    pathname === "/work" || pathname.startsWith("/work/");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);
  const applicationRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLElement | null>(null);
  const projectTriggerRef = useRef<HTMLElement | null>(null);
  const isOverlayOpen = isMenuOpen || isProjectOpen;

  const getTopProjectTrigger = useCallback(
    () => document.querySelector<HTMLElement>("[data-top-start-project]"),
    [],
  );

  const openMenu = useCallback(
    (trigger: HTMLElement) => {
      if (isProjectOpen) {
        return;
      }

      menuTriggerRef.current = trigger;
      setIsMenuOpen(true);
    },
    [isProjectOpen],
  );

  const openProject = useCallback(
    (trigger?: HTMLElement | null) => {
      projectTriggerRef.current = trigger?.isConnected
        ? trigger
        : getTopProjectTrigger();
      setIsMenuOpen(false);
      setIsProjectOpen(true);
    },
    [getTopProjectTrigger],
  );

  useEffect(() => {
    function onStartProject(event: Event) {
      const customEvent = event as CustomEvent<{ trigger?: HTMLElement }>;
      const activeElement =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      openProject(customEvent.detail?.trigger ?? activeElement);
    }

    window.addEventListener("rushico:start-project", onStartProject);
    return () => {
      window.removeEventListener("rushico:start-project", onStartProject);
    };
  }, [openProject]);

  useEffect(() => {
    if (!isOverlayOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [isOverlayOpen]);

  return (
    <>
      <div ref={applicationRef} inert={isOverlayOpen || undefined}>
        <div className="relative z-10 min-h-screen bg-bg shadow-[0_48px_90px_rgba(0,0,0,0.42)]">
          <TopControls onOpenMenu={openMenu} onOpenProject={openProject} />
          <main className="min-h-screen pt-24">{children}</main>
        </div>
        <FinalCta
          onStartProject={openProject}
          primaryHref={usesServicesCta ? "/services" : "/work"}
          primaryEyebrow={usesServicesCta ? "Capabilities" : "Selected work"}
          primaryLabel={usesServicesCta ? "View Services" : "View Work"}
        />
        <div aria-hidden="true" className="h-[46rem] lg:h-[34rem]" />
      </div>
      <MenuPanel
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onStartProject={() => openProject(null)}
        restoreFocusRef={menuTriggerRef}
        getFallbackFocus={() =>
          document.querySelector<HTMLElement>("[data-menu-trigger]")
        }
      />
      <StartProjectModal
        isOpen={isProjectOpen}
        onClose={() => setIsProjectOpen(false)}
        restoreFocusRef={projectTriggerRef}
        getFallbackFocus={getTopProjectTrigger}
      />
    </>
  );
}

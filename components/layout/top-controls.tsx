"use client";

import Link from "next/link";
import { Button } from "@/components/primitives/button";

type TopControlsProps = {
  onOpenMenu: (trigger: HTMLElement) => void;
  onOpenProject: (trigger: HTMLElement) => void;
};

export function TopControls({ onOpenMenu, onOpenProject }: TopControlsProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-[linear-gradient(to_bottom,rgba(9,10,8,1)_0%,rgba(9,10,8,1)_76%,rgba(9,10,8,0)_100%)] px-4 pb-5 pt-4 sm:px-6">
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between">
        <div>
          <Button
            variant="pill"
            onClick={(event) => onOpenMenu(event.currentTarget)}
            aria-label="Open menu"
            data-menu-trigger=""
            className="px-3 text-xs sm:px-5 sm:text-sm"
          >
            Menu
          </Button>
        </div>
        <Link
          href="/"
          className="absolute left-1/2 inline-flex min-h-11 min-w-11 -translate-x-1/2 touch-manipulation items-center justify-center px-2 text-sm font-semibold tracking-normal text-text transition hover:text-accent active:text-accent sm:text-lg"
          aria-label="RushiCo home"
        >
          RushiCo
        </Link>
        <div>
          <Button
            variant="pill"
            onClick={(event) => onOpenProject(event.currentTarget)}
            data-top-start-project=""
            className="px-2.5 text-[11px] sm:px-5 sm:text-sm"
          >
            Start a Project
          </Button>
        </div>
      </div>
    </header>
  );
}

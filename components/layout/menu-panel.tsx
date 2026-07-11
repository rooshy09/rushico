"use client";

import { useCallback, useRef, type RefObject } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { Button } from "@/components/primitives/button";
import { useOverlayFocus } from "@/components/layout/use-overlay-focus";

type MenuPanelProps = {
  isOpen: boolean;
  onClose: () => void;
  onStartProject: () => void;
  restoreFocusRef: RefObject<HTMLElement | null>;
  getFallbackFocus: () => HTMLElement | null;
};

const primaryLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
];

export function MenuPanel({
  isOpen,
  onClose,
  onStartProject,
  restoreFocusRef,
  getFallbackFocus,
}: MenuPanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const shouldRestoreFocusRef = useRef(true);
  const closeMenu = useCallback(() => onClose(), [onClose]);

  useOverlayFocus({
    isOpen,
    containerRef: panelRef,
    initialFocusRef: firstLinkRef,
    restoreFocusRef,
    shouldRestoreFocusRef,
    onEscape: closeMenu,
    getFallbackFocus,
  });

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close menu overlay"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 bg-bg/70 backdrop-blur-sm"
        onClick={closeMenu}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="RushiCo menu"
        tabIndex={-1}
        className="absolute left-4 top-4 flex max-h-[calc(100vh-2rem)] w-[min(42rem,calc(100vw-2rem))] flex-col overflow-y-auto overscroll-contain border border-line bg-surface p-5 shadow-2xl sm:p-7"
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="text-sm font-semibold text-muted">RushiCo</span>
          <Button variant="ghost" onClick={closeMenu} aria-label="Close menu">
            Close
          </Button>
        </div>

        <nav className="space-y-1" aria-label="Main navigation">
          {primaryLinks.map((link, index) => (
            <Link
              key={link.href}
              ref={index === 0 ? firstLinkRef : undefined}
              href={link.href}
              onClick={() => {
                shouldRestoreFocusRef.current = false;
                onClose();
              }}
              className="flex touch-manipulation border-t border-line py-4 text-4xl font-semibold leading-none text-text transition hover:text-accent active:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              shouldRestoreFocusRef.current = false;
              onStartProject();
            }}
            className="flex w-full touch-manipulation border-y border-line py-4 text-left text-4xl font-semibold leading-none text-text transition hover:text-accent active:text-accent"
          >
            Start a Project
          </button>
        </nav>

        <div className="mt-10 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase text-accent">Services</p>
            <div className="mt-4 space-y-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services#${service.slug}`}
                  onClick={() => {
                    shouldRestoreFocusRef.current = false;
                    onClose();
                  }}
                  className="flex min-h-11 touch-manipulation items-center text-sm text-muted transition hover:text-text active:text-text"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-accent">Contact</p>
            <p className="mt-4 text-sm leading-6 text-muted">
              Tell us what you are building, what needs to improve, and where
              the project needs to go.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

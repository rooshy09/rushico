"use client";

import { useEffect, type RefObject } from "react";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

type UseOverlayFocusOptions = {
  isOpen: boolean;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef: RefObject<HTMLElement | null>;
  restoreFocusRef: RefObject<HTMLElement | null>;
  shouldRestoreFocusRef: RefObject<boolean>;
  onEscape: () => void;
  getFallbackFocus?: () => HTMLElement | null;
};

function getFocusableElements(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(focusableSelector)).filter(
    (element) => {
      const styles = window.getComputedStyle(element);
      return (
        element.getClientRects().length > 0 &&
        styles.visibility !== "hidden" &&
        styles.display !== "none" &&
        element.getAttribute("aria-hidden") !== "true"
      );
    },
  );
}

export function useOverlayFocus({
  isOpen,
  containerRef,
  initialFocusRef,
  restoreFocusRef,
  shouldRestoreFocusRef,
  onEscape,
  getFallbackFocus,
}: UseOverlayFocusOptions) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    shouldRestoreFocusRef.current = true;
    const frame = window.requestAnimationFrame(() => {
      const container = containerRef.current;
      const preferredTarget = initialFocusRef.current;
      const fallbackTarget = container ? getFocusableElements(container)[0] : null;
      (preferredTarget ?? fallbackTarget ?? container)?.focus();
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onEscape();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const container = containerRef.current;

      if (!container) {
        return;
      }

      const focusableElements = getFocusableElements(container);

      if (focusableElements.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (!container.contains(activeElement)) {
        event.preventDefault();
        firstElement.focus();
      } else if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);

      if (!shouldRestoreFocusRef.current) {
        return;
      }

      const restoreTarget = restoreFocusRef.current;
      const target = restoreTarget?.isConnected
        ? restoreTarget
        : getFallbackFocus?.();
      window.requestAnimationFrame(() => target?.focus());
    };
  }, [
    containerRef,
    getFallbackFocus,
    initialFocusRef,
    isOpen,
    onEscape,
    restoreFocusRef,
    shouldRestoreFocusRef,
  ]);
}

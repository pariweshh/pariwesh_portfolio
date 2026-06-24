"use client";

import { useSyncExternalStore } from "react";

/**
 * Shared viewport hooks built on useSyncExternalStore so that reading the
 * browser's size is a proper external-store subscription rather than a
 * setState-inside-useEffect (which triggers cascading renders and is flagged
 * by react-hooks/set-state-in-effect).
 *
 * During SSR / hydration the server snapshot is returned, then React
 * reconciles to the real client value automatically — no hydration mismatch.
 */

function subscribe(callback: () => void): () => void {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

/** Returns true when the viewport width is below `breakpoint` (default 768px). */
export function useIsMobile(breakpoint = 768): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.innerWidth < breakpoint,
    () => false,
  );
}

/** Returns the current viewport height, falling back to `serverDefault` during SSR. */
export function useWindowHeight(serverDefault = 0): number {
  return useSyncExternalStore(
    subscribe,
    () => window.innerHeight,
    () => serverDefault,
  );
}

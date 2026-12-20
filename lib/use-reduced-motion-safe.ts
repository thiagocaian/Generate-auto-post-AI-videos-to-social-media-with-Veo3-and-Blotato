"use client";

import { useReducedMotion } from "framer-motion";
import { useSyncExternalStore } from "react";

/**
 * Framer Motion's useReducedMotion() is null/false on the server and true on
 * the client when the user has "Reduce Motion" on (common on iPhone). Branching
 * render props such as `initial` on that value causes a hydration mismatch
 * (React #418 / #423) and remounts the whole page.
 *
 * This hook stays false through SSR and hydration, then reads the real
 * preference after the tree has attached.
 */
function subscribe() {
  return () => {};
}
function clientTrue() {
  return true;
}
function serverFalse() {
  return false;
}

function useIsHydrated() {
  return useSyncExternalStore(subscribe, clientTrue, serverFalse);
}

export function useReducedMotionSafe(): boolean {
  const hydrated = useIsHydrated();
  const reduced = useReducedMotion() === true;
  return hydrated && reduced;
}

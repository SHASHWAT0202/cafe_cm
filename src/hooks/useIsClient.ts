"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True only after hydration. Lets a component read genuinely client-side state
 * (here: the current time) during render without a setState-in-effect and
 * without risking a server/client markup mismatch.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

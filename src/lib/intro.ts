"use client";

/**
 * Tiny coordination channel between the preloader and the hero, so the hero's
 * opening timeline starts exactly as the curtain clears rather than guessing
 * at a delay.
 */
let resolve: (() => void) | null = null;
let settled = false;

const promise = new Promise<void>((res) => {
  resolve = res;
});

export function completeIntro() {
  if (settled) return;
  settled = true;
  resolve?.();
}

/** Never blocks longer than the fallback, even if the preloader is absent. */
export function whenIntroReady(fallbackMs = 2600): Promise<void> {
  return Promise.race([
    promise,
    new Promise<void>((res) => setTimeout(res, fallbackMs)),
  ]);
}

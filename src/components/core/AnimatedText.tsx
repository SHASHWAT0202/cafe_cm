"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** lines reads as editorial; words is lighter; chars only for short display type. */
  split?: "lines" | "words" | "chars";
  stagger?: number;
  delay?: number;
  duration?: number;
  start?: string;
  /** Run immediately instead of waiting for the element to scroll into view. */
  immediate?: boolean;
};

/**
 * Masked type reveal. Each line rises out of its own overflow box, which
 * reads as printing rather than fading — the difference between editorial
 * motion and a generic fade-in.
 */
export default function AnimatedText({
  children,
  as: Tag = "div",
  className,
  split = "lines",
  stagger = 0.09,
  delay = 0,
  duration = 1.1,
  start = "top 85%",
  immediate = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      let instance: SplitText | null = null;
      let tween: gsap.core.Tween | null = null;
      let cancelled = false;

      const run = () => {
        if (cancelled || !ref.current) return;

        instance = SplitText.create(el, {
          type: split,
          mask: split,
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            const targets =
              split === "lines" ? self.lines : split === "words" ? self.words : self.chars;

            tween = gsap.from(targets, {
              yPercent: 118,
              rotate: split === "lines" ? 1.4 : 0,
              duration,
              delay,
              stagger,
              ease: "power4.out",
              scrollTrigger: immediate ? undefined : { trigger: el, start, once: true },
            });
            return tween;
          },
        });

        gsap.set(el, { autoAlpha: 1 });
        ScrollTrigger.refresh();
      };

      // Line boxes must be measured against the real webfont, not the fallback.
      const fontsReady = typeof document !== "undefined" && document.fonts?.ready;
      if (fontsReady) {
        fontsReady.then(run).catch(run);
      } else {
        run();
      }

      return () => {
        cancelled = true;
        tween?.kill();
        instance?.revert();
      };
    },
    { scope: ref, dependencies: [] },
  );

  return (
    <Tag ref={ref} className={cn("invisible", className)}>
      {children}
    </Tag>
  );
}

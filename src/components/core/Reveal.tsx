"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  start?: string;
  stagger?: number;
  /** Animate direct children individually instead of the block as a whole. */
  childrenStagger?: boolean;
};

/** Small, quiet entrance for non-type elements. Deliberately understated. */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  start = "top 88%",
  stagger = 0.08,
  childrenStagger = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      const targets = childrenStagger ? Array.from(el.children) : el;
      gsap.set(el, { autoAlpha: 1 });
      gsap.from(targets, {
        y,
        autoAlpha: 0,
        duration: 1.1,
        delay,
        stagger: childrenStagger ? stagger : 0,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    { scope: ref, dependencies: [] },
  );

  return (
    <div ref={ref} className={cn("invisible", className)}>
      {children}
    </div>
  );
}

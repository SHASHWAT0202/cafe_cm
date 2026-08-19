"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { completeIntro } from "@/lib/intro";
import { getLenis } from "@/components/core/SmoothScroll";

/**
 * A short hold before the room opens. Two panels part vertically rather than
 * fading, which reads as a door rather than a loading screen.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const finish = () => {
        setDone(true);
        completeIntro();
        getLenis()?.start();
      };

      if (reduced) {
        gsap.set(el, { autoAlpha: 0 });
        finish();
        return;
      }

      getLenis()?.stop();
      window.scrollTo(0, 0);

      const counter = { v: 0 };
      const tl = gsap.timeline({ onComplete: finish });

      tl.to(counter, {
        v: 100,
        duration: 1.15,
        ease: "power2.inOut",
        onUpdate: () => setCount(Math.round(counter.v)),
      })
        .to("[data-line]", { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, 0)
        .to("[data-word]", { yPercent: -110, duration: 0.7, stagger: 0.05, ease: "power3.inOut" }, "-=0.15")
        .to("[data-meta]", { autoAlpha: 0, duration: 0.4 }, "<")
        .to(
          "[data-shutter]",
          {
            scaleY: 0,
            duration: 1.05,
            stagger: 0.08,
            ease: "power4.inOut",
            transformOrigin: "top center",
          },
          "-=0.25",
        );
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden={done}
      className={`fixed inset-0 z-[500] ${done ? "hidden" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      {/* Two shutters so the reveal has a seam, like a curtain rather than a wipe. */}
      <div className="absolute inset-0 flex">
        <div data-shutter className="h-full w-1/2 origin-top bg-ink" />
        <div data-shutter className="h-full w-1/2 origin-top bg-ink" />
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <div className="overflow-hidden">
          <h1 className="flex gap-[0.3em] font-display text-[clamp(1.75rem,6vw,3.25rem)] leading-none tracking-[0.02em] text-cream">
            <span data-word className="block">CLAY</span>
            <span data-word className="block text-ember">&</span>
            <span data-word className="block">EMBER</span>
          </h1>
        </div>

        <div data-meta className="mt-8 flex w-[min(72vw,22rem)] flex-col items-center gap-3">
          <div className="h-px w-full bg-cream/15">
            <div data-line className="h-full w-full origin-left scale-x-0 bg-ember" />
          </div>
          <div className="flex w-full items-center justify-between">
            <span className="eyebrow text-cream/40">The Old Pottery</span>
            <span className="font-mono text-[0.625rem] tracking-[0.2em] text-cream/60">
              {count.toString().padStart(3, "0")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

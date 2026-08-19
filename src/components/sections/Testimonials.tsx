"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

const DURATION = 7000;

/**
 * One guest at a time. No card grid — a single large quote that changes,
 * with the timing visible so it never feels like something moved on its own.
 */
export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setIndex((next + testimonials.length) % testimonials.length);
  }, []);

  // Auto-advance, unless the reader is interacting or has asked for less motion.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(t);
  }, [index, paused, go]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el.querySelectorAll("[data-quote-part]"),
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.07, ease: "power3.out" },
      );
    },
    { dependencies: [index], scope: root },
  );

  const t = testimonials[index];

  return (
    <section
      ref={root}
      className="relative bg-soot py-[clamp(5rem,14vh,9rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container-edge">
        <div className="mb-12 flex items-center gap-4">
          <span className="eyebrow text-cream/40">12</span>
          <span aria-hidden className="h-px w-10 bg-cream/20" />
          <span className="eyebrow text-cream/40">From the room</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <blockquote className="lg:col-span-9" aria-live="polite">
            <p
              data-quote-part
              className="max-w-4xl font-display text-[clamp(1.5rem,3.8vw,3.25rem)] font-light leading-[1.14] tracking-[-0.025em] text-cream"
            >
              <span aria-hidden className="text-ember">&ldquo;</span>
              {t.quote}
              <span aria-hidden className="text-ember">&rdquo;</span>
            </p>
            <footer data-quote-part className="mt-8 flex items-baseline gap-4">
              <cite className="not-italic eyebrow text-cream/70">{t.name}</cite>
              <span aria-hidden className="h-px w-8 bg-cream/20" />
              <span className="eyebrow text-cream/35">{t.meta}</span>
            </footer>
          </blockquote>

          {/* controls */}
          <div className="flex items-end justify-between gap-6 lg:col-span-3 lg:flex-col lg:items-end lg:justify-end">
            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => go(i)}
                  aria-label={`Show review ${i + 1} of ${testimonials.length}`}
                  aria-current={i === index}
                  className="group flex h-11 items-center"
                >
                  <span
                    className={cn(
                      "block h-px w-8 transition-colors duration-500",
                      i === index ? "bg-ember" : "bg-cream/25 group-hover:bg-cream/60",
                    )}
                  />
                </button>
              ))}
            </div>
            <span className="font-mono text-[0.625rem] tracking-[0.2em] text-cream/35">
              {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

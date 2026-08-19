"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import AnimatedText from "@/components/core/AnimatedText";

const VALUES = ["LOCAL.", "SEASONAL.", "HANDCRAFTED.", "INTENTIONAL."];

/**
 * The turn from atmosphere into intent. One sentence, then four words that
 * arrive on their own timing as the section passes through.
 */
export default function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el.querySelectorAll("[data-value]"), { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        el.querySelectorAll("[data-value]"),
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: { trigger: el.querySelector("[data-values]"), start: "top 78%", once: true },
        },
      );

      // The rule draws itself as the block settles.
      gsap.fromTo(
        el.querySelector("[data-rule]"),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.6,
          ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 60%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-paper text-ink">
      <div className="container-edge py-[clamp(6rem,16vh,12rem)]">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:col-start-1">
            <div className="mb-10 flex items-center gap-4">
              <span className="eyebrow text-ink/40">02</span>
              <span aria-hidden className="h-px w-12 bg-ink/20" />
              <span className="eyebrow text-ink/40">The idea</span>
            </div>

            <AnimatedText
              as="h2"
              split="lines"
              className="font-display text-[clamp(2.25rem,6.2vw,5.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-ink"
            >
              Food should feel like a memory before it feels like a meal.
            </AnimatedText>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-6">
            <p className="max-w-md text-[0.9375rem] leading-[1.75] text-ink/65">
              We cook over wood because it is harder. It asks for attention at
              every stage — the fire, the timing, the moment something comes
              off the bars. That attention is the only thing on the plate that
              you cannot buy in.
            </p>

            <div data-rule aria-hidden className="mt-12 h-px w-full origin-left bg-ink/15" />

            <div data-values className="mt-12 space-y-4">
              {VALUES.map((v, i) => (
                <div key={v} data-value className="flex items-baseline gap-5 opacity-0">
                  <span className="font-mono text-[0.625rem] tabular-nums text-ember">
                    0{i + 1}
                  </span>
                  <span className="font-display text-[clamp(1.5rem,3.4vw,2.5rem)] font-light leading-none tracking-[-0.02em] text-ink">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

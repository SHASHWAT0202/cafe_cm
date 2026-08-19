"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { kitchenFrames } from "@/data/kitchen";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

/**
 * One shift, in five frames. The clock stays with you down the left while the
 * frames alternate — an editorial spread rather than a photo grid.
 */
export default function Kitchen() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>("[data-frame]", el).forEach((frame) => {
        gsap.fromTo(
          frame.querySelector("[data-frame-inner]"),
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "power4.inOut",
            scrollTrigger: { trigger: frame, start: "top 82%", once: true },
          },
        );
        gsap.fromTo(
          frame.querySelector("[data-frame-img]"),
          { scale: 1.28 },
          {
            scale: 1,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 82%", once: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ink py-[clamp(5rem,14vh,9rem)]">
      <div className="container-edge">
        <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-7 flex items-center gap-4">
              <span className="eyebrow text-cream/40">09</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">Behind the pass</span>
            </div>
            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-cream"
            >
              From the kitchen.
            </AnimatedText>
          </div>
          <p className="max-w-sm self-end text-sm leading-[1.8] text-cream/55 lg:col-span-4 lg:col-start-9">
            The room opens at eight. The work starts at four. What follows is
            most of the day nobody sees.
          </p>
        </div>

        <div className="space-y-20 lg:space-y-32">
          {kitchenFrames.map((frame, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={frame.id}
                data-frame
                className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10"
              >
                <div
                  className={`lg:col-span-7 ${flip ? "lg:order-2 lg:col-start-6" : "lg:order-1"}`}
                >
                  <div data-frame-inner className="relative aspect-[4/3] overflow-hidden">
                    <div data-frame-img className="absolute inset-0">
                      <Image
                        src={img(frame.image)}
                        alt={frame.caption}
                        fill
                        sizes="(max-width: 1023px) 100vw, 58vw"
                        quality={80}
                        className="object-cover"
                        placeholder="blur"
                      />
                    </div>
                    <div className="grain-layer" />
                  </div>
                </div>

                <div
                  className={`lg:col-span-4 ${flip ? "lg:order-1 lg:col-start-1" : "lg:order-2 lg:col-start-9"}`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.625rem] tracking-[0.2em] text-ember">
                      {frame.time}
                    </span>
                    <span aria-hidden className="h-px flex-1 bg-cream/15" />
                  </div>
                  <h3 className="mt-4 font-display text-[clamp(1.5rem,2.6vw,2.125rem)] font-light leading-tight tracking-[-0.02em] text-cream">
                    {frame.caption}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-[1.8] text-cream/55">
                    {frame.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

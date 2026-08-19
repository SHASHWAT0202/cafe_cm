"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { dayparts } from "@/data/experiences";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

/**
 * The room told as one day. On desktop the vertical scroll is converted into
 * horizontal travel through five moments; on touch it becomes a snap rail,
 * which is the gesture people already expect there.
 */
export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const rail = el.querySelector<HTMLElement>("[data-rail]");
        const viewport = el.querySelector<HTMLElement>("[data-viewport]");
        if (!rail || !viewport) return;

        const distance = () => rail.scrollWidth - window.innerWidth;

        const tween = gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: viewport,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => setProgress(self.progress),
          },
        });

        // Each photograph drifts a little against the rail for depth.
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", el);
        panels.forEach((panel) => {
          const image = panel.querySelector("[data-panel-img]");
          if (!image) return;
          gsap.fromTo(
            image,
            { xPercent: -9 },
            {
              xPercent: 9,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      return () => {
        mm.revert();
        ScrollTrigger.refresh();
      };
    },
    { scope: root },
  );

  const currentTime = dayparts[Math.min(dayparts.length - 1, Math.floor(progress * dayparts.length))]?.time;

  return (
    <section ref={root} id="experience" className="relative bg-ink">
      <div data-viewport className="relative h-svh overflow-hidden lg:overflow-hidden">
        {/* Section label sits above the rail and stays put while it travels */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 pt-24 lg:pt-28">
          <div className="container-edge flex items-baseline justify-between">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-cream/40">03</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">The experience</span>
            </div>
            <span className="eyebrow hidden text-cream/40 lg:block">
              One room, from 08:00
            </span>
          </div>
        </div>

        <div
          data-rail
          className="rail-scroll flex h-full snap-x snap-mandatory overflow-x-auto motion-safe:lg:snap-none motion-safe:lg:overflow-visible"
        >
          {dayparts.map((d, i) => (
            <article
              key={d.title}
              data-panel
              className="relative flex h-full w-[86vw] flex-none snap-center items-end pb-24 sm:w-[70vw] lg:w-[58vw] lg:pb-20"
            >
              <div className="absolute inset-y-[14%] left-0 right-6 overflow-hidden sm:right-10 lg:inset-y-[16%] lg:right-16">
                <div data-panel-img className="absolute inset-0 scale-[1.18]">
                  <Image
                    src={img(d.image)}
                    alt={d.title.toLowerCase()}
                    fill
                    sizes="(max-width: 1023px) 86vw, 58vw"
                    quality={80}
                    className="object-cover"
                    placeholder="blur"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                <div className="grain-layer" />
              </div>

              <div className="container-edge relative z-10 w-full lg:pl-[clamp(1.25rem,5vw,5.5rem)]">
                <div className="flex items-end justify-between gap-6">
                  <div>
                    <div className="mb-5 flex items-center gap-3">
                      <span className="font-mono text-[0.625rem] tracking-[0.2em] text-ember">
                        {d.index}
                      </span>
                      <span aria-hidden className="h-px w-8 bg-cream/25" />
                      <span className="font-mono text-[0.625rem] tracking-[0.2em] text-cream/60">
                        {d.time}
                      </span>
                    </div>

                    <h3 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[0.88] tracking-[-0.03em] text-cream">
                      {d.title}
                    </h3>

                    <p className="mt-4 font-display text-lg italic leading-snug text-ember-soft sm:text-xl">
                      {d.kicker}
                    </p>

                    <p className="mt-5 max-w-sm text-sm leading-[1.75] text-cream/60">
                      {d.body}
                    </p>
                  </div>

                  <span
                    aria-hidden
                    className="hidden font-mono text-[0.625rem] tracking-[0.2em] text-cream/25 lg:block"
                  >
                    {String(i + 1).padStart(2, "0")} / {String(dayparts.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </article>
          ))}

          {/* Tail card: the day ends at the table */}
          <div className="relative flex h-full w-[80vw] flex-none snap-center items-center justify-center sm:w-[60vw] lg:w-[42vw]">
            <div className="container-edge text-center">
              <AnimatedText
                as="p"
                split="lines"
                className="mx-auto max-w-md font-display text-[clamp(1.75rem,3.4vw,3rem)] font-light leading-[1.05] tracking-[-0.02em] text-cream/85"
              >
                Then the fire is banked, and we do it again tomorrow.
              </AnimatedText>
            </div>
          </div>
        </div>

        {/* Progress — a clock rather than a scrollbar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden pb-10 lg:block">
          <div className="container-edge flex items-center gap-6">
            <span className="font-mono text-[0.625rem] tracking-[0.2em] text-cream/50">
              {currentTime}
            </span>
            <div className="h-px flex-1 bg-cream/12">
              <div
                className="h-full origin-left bg-ember"
                style={{ transform: `scaleX(${Math.max(progress, 0.02)})` }}
              />
            </div>
            <span className="eyebrow text-cream/30">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}

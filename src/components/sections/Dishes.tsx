"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { signatureDishes } from "@/data/dishes";
import { restaurant } from "@/data/restaurant";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

/**
 * Six plates, one at a time. The photograph wipes up over the last one while
 * the copy cross-fades separately — clipping both together would slice through
 * the type mid-transition.
 */
export default function Dishes() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const frames = gsap.utils.toArray<HTMLElement>("[data-dish-frame]", el);
        const copies = gsap.utils.toArray<HTMLElement>("[data-dish-copy]", el);
        const stage = el.querySelector<HTMLElement>("[data-stage]");
        if (!stage || frames.length < 2) return;

        gsap.set(frames.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(
          frames.slice(1).map((f) => f.querySelector("[data-dish-img]")),
          { scale: 1.22 },
        );
        gsap.set(copies.slice(1), { autoAlpha: 0, y: 28 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${(frames.length - 1) * 85}%`,
            pin: stage,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.round(self.progress * (frames.length - 1))),
          },
        });

        frames.slice(1).forEach((frame, i) => {
          tl.to(frame, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, i)
            .to(frame.querySelector("[data-dish-img]"), { scale: 1, duration: 1.2, ease: "power2.out" }, i)
            .to(frames[i].querySelector("[data-dish-img]"), { scale: 1.08, duration: 1, ease: "none" }, i)
            // copy hands over in the middle of the wipe
            .to(copies[i], { autoAlpha: 0, y: -26, duration: 0.4, ease: "power2.in" }, i)
            .to(copies[i + 1], { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" }, i + 0.45);
        });

        // The section title belongs to the first plate only.
        tl.to(el.querySelector("[data-dishes-title]"), { autoAlpha: 0, duration: 0.4 }, 0.1);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-ink">
      <div data-stage className="relative motion-safe:lg:h-svh motion-safe:lg:overflow-hidden">
        {/* Desktop chrome */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 hidden pt-28 motion-safe:lg:block">
          <div className="container-edge flex items-start justify-between">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-cream/40">04</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">Signature plates</span>
            </div>
            <ul className="flex flex-col items-end gap-2">
              {signatureDishes.map((d, i) => (
                <li
                  key={d.id}
                  className={`font-mono text-[0.625rem] tracking-[0.2em] transition-colors duration-500 ${
                    i === active ? "text-ember" : "text-cream/25"
                  }`}
                >
                  {d.index}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile heading */}
        <div className="container-edge pt-[clamp(5rem,12vh,7rem)] motion-safe:lg:hidden">
          <div className="mb-6 flex items-center gap-4">
            <span className="eyebrow text-cream/40">04</span>
            <span aria-hidden className="h-px w-10 bg-cream/20" />
            <span className="eyebrow text-cream/40">Signature plates</span>
          </div>
          <AnimatedText as="h2" className="font-display text-display-md font-light text-cream">
            Made by hand.
          </AnimatedText>
        </div>

        {/*
          `lg:contents` lets each dish stay one block on mobile (photograph then
          copy) while its two halves drop into the same grid cells on desktop,
          so all six stack without absolute positioning.
        */}
        <div className="motion-safe:lg:grid motion-safe:lg:h-full motion-safe:lg:grid-cols-12">
          {signatureDishes.map((dish) => (
            <article key={dish.id} className="motion-safe:lg:contents">
              <div
                data-dish-frame
                className="relative h-[58svh] w-full overflow-hidden motion-safe:lg:col-span-7 motion-safe:lg:col-start-1 motion-safe:lg:row-start-1 motion-safe:lg:h-full"
              >
                <div data-dish-img className="absolute inset-0">
                  <Image
                    src={img(dish.image)}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    quality={80}
                    className="object-cover"
                    placeholder="blur"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-ink/35 via-transparent to-ink/55" />
                <div className="grain-layer" />
                <span className="absolute bottom-6 left-6 z-10 font-mono text-[0.625rem] tracking-[0.2em] text-cream/55">
                  {dish.index} — {dish.course}
                </span>
              </div>

              <div
                data-dish-copy
                className="flex items-center px-[var(--gutter)] py-14 motion-safe:lg:col-span-5 motion-safe:lg:col-start-8 motion-safe:lg:row-start-1 motion-safe:lg:h-full motion-safe:lg:py-0 motion-safe:lg:pr-[clamp(1.25rem,5vw,5.5rem)]"
              >
                <div className="w-full max-w-lg">
                  <h3 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-cream">
                    {dish.name}
                  </h3>

                  <p className="mt-6 max-w-md text-sm leading-[1.8] text-cream/60">
                    {dish.description}
                  </p>

                  <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                    {dish.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-cream/45"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex items-baseline gap-6 border-t border-cream/12 pt-6">
                    <span className="font-display text-2xl text-ember">
                      {restaurant.currency}
                      {dish.price}
                    </span>
                    <span className="eyebrow text-cream/35">{dish.course}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Title, held over the opening plate */}
        <div
          data-dishes-title
          className="pointer-events-none absolute bottom-[9%] left-0 z-30 hidden motion-safe:lg:block"
        >
          <div className="container-edge">
            <h2 className="font-display text-[clamp(3rem,5.5vw,4.5rem)] font-light leading-[0.9] tracking-[-0.03em] text-cream">
              Made by hand.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}

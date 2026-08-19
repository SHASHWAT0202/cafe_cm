"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img } from "@/lib/images";
import { restaurant } from "@/data/restaurant";
import { whenIntroReady } from "@/lib/intro";
import { scrollToSection } from "@/components/core/SmoothScroll";

/** Frame geometry per phase. Animating real geometry (rather than cropping a
 *  window) means the photograph re-fits at every size, so the compressed
 *  plate shows the whole composition instead of a zoomed detail. */
const FRAME = {
  desktop: {
    column: { top: "6%", left: "52%", right: "5%", bottom: "12%" },
    full: { top: "0%", left: "0%", right: "0%", bottom: "0%" },
    plate: { top: "12%", left: "22%", right: "22%", bottom: "18%" },
  },
  mobile: {
    column: { top: "38%", left: "0%", right: "0%", bottom: "0%" },
    full: { top: "0%", left: "0%", right: "0%", bottom: "0%" },
    plate: { top: "18%", left: "7%", right: "7%", bottom: "22%" },
  },
};

/**
 * The hero across one pinned scroll: the photograph opens from a tall column
 * to the full room, the name breaks apart and leaves, and the room then
 * compresses into a framed plate with the next section arriving beneath it.
 */
export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const q = gsap.utils.selector(el);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      /* ---------- Opening ---------- */
      gsap.set(q("[data-line-inner]"), { yPercent: 115 });
      gsap.set(q("[data-fade]"), { autoAlpha: 0, y: 18 });
      gsap.set(q("[data-frame]"), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(q("[data-hero-img]"), { scale: 1.32 });

      if (reduced) {
        gsap.set(q("[data-line-inner]"), { yPercent: 0 });
        gsap.set(q("[data-fade]"), { autoAlpha: 1, y: 0 });
        gsap.set(q("[data-frame]"), { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(q("[data-hero-img]"), { scale: 1 });
        return;
      }

      whenIntroReady().then(() => {
        if (!root.current) return;
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .to(q("[data-frame]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5 })
          .to(q("[data-hero-img]"), { scale: 1, duration: 2.4, ease: "power2.out" }, 0)
          .to(q("[data-line-inner]"), { yPercent: 0, duration: 1.25, stagger: 0.1 }, 0.25)
          .to(q("[data-fade]"), { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.9);
      });

      /* ---------- Scroll choreography ---------- */
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { isDesktop } = ctx.conditions as { isDesktop: boolean };
          const g = isDesktop ? FRAME.desktop : FRAME.mobile;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: isDesktop ? "+=190%" : "+=130%",
              scrub: 1,
              pin: q("[data-stage]")[0],
              anticipatePin: 1,
            },
          });

          // 1 — the column opens out into the room
          tl.fromTo(
            q("[data-column]"),
            { ...g.column },
            { ...g.full, duration: 1, ease: "power2.inOut" },
            0,
          )
            .to(q("[data-veil]"), { opacity: 0.5, duration: 1 }, 0)
            .to(q("[data-hero-img]"), { scale: 1.07, duration: 1.5, ease: "none" }, 0)

            // 2 — the name leaves before the photograph is at its widest
            .to(q("[data-word-clay]"), { xPercent: -16, yPercent: -62, autoAlpha: 0, duration: 0.6 }, 0.3)
            .to(q("[data-word-amp]"), { scale: 2.4, autoAlpha: 0, duration: 0.6 }, 0.33)
            .to(q("[data-word-ember]"), { xPercent: 18, yPercent: 52, autoAlpha: 0, duration: 0.6 }, 0.36)
            .to(q("[data-hero-meta]"), { autoAlpha: 0, y: -24, duration: 0.5 }, 0.22)

            // 3 — and compresses into a framed plate
            .to(q("[data-column]"), { ...g.plate, duration: 1.15, ease: "power3.inOut" }, 1.45)
            .to(q("[data-hero-img]"), { scale: 1, duration: 1.15, ease: "power3.inOut" }, 1.45)
            .to(q("[data-veil]"), { opacity: 0.14, duration: 1.15 }, 1.45)
            .fromTo(
              q("[data-plate-caption]"),
              { autoAlpha: 0, y: 20 },
              { autoAlpha: 1, y: 0, duration: 0.7 },
              2.05,
            );

          return () => {
            tl.scrollTrigger?.kill();
            tl.kill();
          };
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} id="top" className="relative h-svh">
      <div data-stage className="relative h-svh w-full overflow-hidden bg-ink">
        {/* Photograph ------------------------------------------------ */}
        <div
          data-column
          className="absolute bottom-0 left-0 right-0 top-[38%] overflow-hidden lg:bottom-[12%] lg:left-[52%] lg:right-[5%] lg:top-[6%]"
        >
          <div data-frame className="absolute inset-0">
            <Image
              data-hero-img
              src={img("space-hall")}
              alt="The dining room at Clay &amp; Ember before service"
              fill
              priority
              quality={88}
              sizes="100vw"
              className="object-cover object-center"
              placeholder="blur"
            />
            <div data-veil className="absolute inset-0 bg-ink opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
            {/* On phones the wordmark sits over the top of the photograph — keep it readable. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-ink via-ink/45 to-transparent lg:hidden"
            />
            <div className="grain-layer" />
          </div>
        </div>

        {/* Type ------------------------------------------------------ */}
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="container-edge flex h-full flex-col justify-between pb-24 pt-28 sm:pb-16 lg:pb-20 lg:pt-32">
            <div data-hero-meta className="flex items-start justify-between">
              <div data-fade className="max-w-[22rem]">
                <p className="eyebrow text-cream/50">{restaurant.descriptor}</p>
              </div>
            </div>

            <div className="relative">
              <h1 className="sr-only">
                {restaurant.name} — {restaurant.tagline}
              </h1>

              <div aria-hidden className="select-none">
                <div className="overflow-hidden">
                  <span
                    data-line-inner
                    data-word-clay
                    className="block font-display text-display-xl font-light leading-[0.82] text-cream"
                  >
                    CLAY
                  </span>
                </div>

                <div className="flex items-end gap-[3vw] pl-[6vw] sm:pl-[10vw]">
                  <div className="overflow-hidden pb-[1.5vw]">
                    <span
                      data-line-inner
                      data-word-amp
                      className="block font-display text-[clamp(1.75rem,5vw,4.5rem)] italic leading-none text-ember"
                    >
                      &amp;
                    </span>
                  </div>
                  <div className="overflow-hidden">
                    <span
                      data-line-inner
                      data-word-ember
                      className="block font-display text-display-xl font-light leading-[0.82] text-cream"
                    >
                      EMBER
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div data-hero-meta className="flex items-end justify-between gap-6 max-[374px]:flex-col max-[374px]:items-start">
              <ul data-fade className="space-y-1.5">
                {restaurant.pillars.map((p) => (
                  <li key={p} className="flex items-center gap-3">
                    <span aria-hidden className="h-px w-5 bg-ember/70 sm:w-8" />
                    <span className="eyebrow text-cream/75">{p}</span>
                  </li>
                ))}
              </ul>

              <div data-fade className="pointer-events-auto flex flex-col items-end gap-4 max-[374px]:items-start">
                <p className="hidden max-w-[15rem] text-right font-display text-lg leading-snug text-cream/70 sm:block">
                  {restaurant.tagline}
                </p>
                <button
                  onClick={() => scrollToSection("#reserve")}
                  data-cursor="Reserve"
                  className="group inline-flex items-center gap-3 border-b border-cream/30 pb-2 transition-colors duration-500 hover:border-ember"
                >
                  <span className="eyebrow text-cream">Reserve a table</span>
                  <span
                    aria-hidden
                    className="text-cream transition-transform duration-500 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          data-plate-caption
          className="pointer-events-none absolute inset-x-0 bottom-[7%] z-20 opacity-0"
        >
          <div className="container-edge flex items-baseline justify-between">
            <span className="eyebrow text-cream/50">Fig. 01</span>
            <span className="eyebrow text-cream/50">The room, 18:20</span>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img } from "@/lib/images";
import { restaurant } from "@/data/restaurant";
import { scrollToSection } from "@/components/core/SmoothScroll";
import AnimatedText from "@/components/core/AnimatedText";

/**
 * The close. Deliberately built from the same parts as the hero — the same
 * room, the same type, the same single instruction — so the page ends where
 * it began.
 */
export default function FinalCTA() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el.querySelector("[data-cta-img]"),
        { scale: 1.22, yPercent: -6 },
        {
          scale: 1,
          yPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative isolate flex min-h-svh items-center overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <div data-cta-img className="absolute inset-0">
          <Image
            src={img("hero-room")}
            alt=""
            fill
            sizes="100vw"
            quality={80}
            placeholder="blur"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-ink/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        <div className="grain-layer" />
      </div>

      <div className="container-edge w-full py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow mb-10 text-cream/45">{restaurant.descriptor}</p>

          <AnimatedText
            as="h2"
            split="lines"
            className="font-display text-[clamp(3rem,11vw,9rem)] font-light leading-[0.86] tracking-[-0.04em] text-cream"
          >
            Your table is waiting.
          </AnimatedText>

          <p className="mx-auto mt-9 max-w-md text-sm leading-[1.8] text-cream/60">
            Seven days, from eight in the morning. The fire is lit by five.
          </p>

          <div className="mt-12 flex flex-col items-center gap-6">
            <button
              onClick={() => scrollToSection("#reserve")}
              data-cursor="Reserve"
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-cream px-10 py-5 text-ink transition-colors duration-500 hover:text-cream"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-bottom scale-y-0 bg-ember transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
              />
              <span className="eyebrow relative z-10">Reserve a table</span>
              <span aria-hidden className="relative z-10 transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </button>

            <a
              href={restaurant.contact.phoneHref}
              className="eyebrow inline-block py-2.5 text-cream/45 underline-offset-8 transition-colors duration-400 hover:text-cream hover:underline"
            >
              Or call {restaurant.contact.phoneLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

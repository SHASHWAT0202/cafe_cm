"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { signaturePlate } from "@/data/dishes";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

/**
 * One plate, explorable. Hover (or tap) a marker and the component of the
 * dish names itself. Deliberately restrained — five points, no more.
 */
export default function SignatureDish() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el.querySelector("[data-plate]"),
        { scale: 1.12, yPercent: 4 },
        {
          scale: 1,
          yPercent: -4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      gsap.fromTo(
        el.querySelectorAll("[data-dot]"),
        { autoAlpha: 0, scale: 0.4 },
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "back.out(2)",
          scrollTrigger: { trigger: el, start: "top 55%", once: true },
        },
      );
    },
    { scope: root },
  );

  const current = signaturePlate.hotspots.find((h) => h.id === active);

  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-[clamp(5rem,14vh,10rem)]">
      <div className="container-edge">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="lg:col-span-4 lg:pt-10">
            <div className="mb-7 flex items-center gap-4">
              <span className="eyebrow text-cream/40">05</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">Anatomy of a plate</span>
            </div>

            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-light leading-[0.95] tracking-[-0.03em] text-cream"
            >
              {signaturePlate.name}
            </AnimatedText>

            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-cream/55">
              {signaturePlate.intro}
            </p>

            {/* The detail panel — reserves its own space so nothing jumps */}
            <div className="mt-10 min-h-[9rem] border-t border-cream/12 pt-6">
              {current ? (
                <div key={current.id}>
                  <p className="eyebrow mb-3 text-ember">{current.label}</p>
                  <p className="max-w-sm text-sm leading-[1.8] text-cream/75">
                    {current.detail}
                  </p>
                </div>
              ) : (
                <p className="max-w-sm text-sm leading-[1.8] text-cream/35">
                  Five points on the plate. Hover one — or tap, on a phone — to see
                  what it is and why it is there.
                </p>
              )}
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-6 lg:hidden">
              {signaturePlate.hotspots.map((h) => (
                <li key={h.id}>
                  <button
                    onClick={() => setActive((p) => (p === h.id ? null : h.id))}
                    aria-pressed={active === h.id}
                    className={`py-3.5 font-mono text-[0.625rem] uppercase tracking-[0.16em] transition-colors ${
                      active === h.id ? "text-ember" : "text-cream/45"
                    }`}
                  >
                    {h.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Plate */}
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/2] lg:aspect-[4/5]">
              <div data-plate className="absolute inset-0">
                <Image
                  src={img(signaturePlate.image)}
                  alt="Ember toast, seen from above"
                  fill
                  sizes="(max-width: 1023px) 100vw, 55vw"
                  quality={80}
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
              <div className="absolute inset-0 bg-ink/15" />
              <div className="grain-layer" />

              {signaturePlate.hotspots.map((h) => {
                const isOn = active === h.id;
                return (
                  <button
                    key={h.id}
                    data-dot
                    style={{ left: `${h.x}%`, top: `${h.y}%` }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    onMouseEnter={() => setActive(h.id)}
                    onMouseLeave={() => setActive((p) => (p === h.id ? null : p))}
                    onFocus={() => setActive(h.id)}
                    onBlur={() => setActive((p) => (p === h.id ? null : p))}
                    onClick={() => setActive((p) => (p === h.id ? null : h.id))}
                    aria-label={`${h.label}: ${h.detail}`}
                    aria-pressed={isOn}
                  >
                    <span className="relative flex h-9 w-9 items-center justify-center">
                      {/* quiet halo, only while active */}
                      <span
                        aria-hidden
                        className={`absolute inset-0 rounded-full border transition-all duration-500 ${
                          isOn
                            ? "scale-100 border-cream/70 bg-ink/40"
                            : "scale-75 border-cream/25 bg-transparent"
                        }`}
                      />
                      <span
                        aria-hidden
                        className={`relative h-1.5 w-1.5 rounded-full transition-colors duration-400 ${
                          isOn ? "bg-ember" : "bg-cream"
                        }`}
                      />
                    </span>

                    {/* Inline label on wide screens */}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute left-11 top-1/2 hidden -translate-y-1/2 whitespace-nowrap font-mono text-[0.625rem] uppercase tracking-[0.16em] transition-all duration-500 lg:block ${
                        isOn ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      } text-cream`}
                    >
                      {h.label}
                    </span>
                  </button>
                );
              })}

              <span className="absolute bottom-5 right-6 z-10 font-mono text-[0.625rem] tracking-[0.2em] text-cream/45">
                {signaturePlate.course}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

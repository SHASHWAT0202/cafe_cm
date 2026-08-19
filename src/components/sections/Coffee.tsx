"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { coffeeMethods } from "@/data/coffee";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";
import { cn } from "@/lib/utils";

/**
 * The coffee programme, driven by the reader rather than the scrollbar —
 * a deliberate change of pace after two scroll-linked sections.
 */
export default function Coffee() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const method = coffeeMethods[active];

  // Cross-fade the photograph and settle the detail column on each change.
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        el.querySelector("[data-coffee-img]"),
        { autoAlpha: 0, scale: 1.08 },
        { autoAlpha: 1, scale: 1, duration: 0.9, ease: "power3.out" },
      );
      gsap.fromTo(
        el.querySelectorAll("[data-spec]"),
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" },
      );
    },
    { dependencies: [active], scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-soot">
      {/* bean texture, barely there */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <Image src={img("coffee-beans")} alt="" fill sizes="100vw" quality={70} className="object-cover" />
      </div>

      <div className="container-edge relative py-[clamp(5rem,14vh,9rem)]">
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="eyebrow text-cream/40">07</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">The slow bar</span>
            </div>
            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-cream"
            >
              Coffee, done properly.
            </AnimatedText>
          </div>
          <p className="max-w-xs text-sm leading-[1.8] text-cream/55">
            One machine, one grinder, and a bench angled so you can watch the
            pour instead of someone&rsquo;s back.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Selector */}
          <div className="lg:col-span-5">
            <ul className="border-t border-cream/12">
              {coffeeMethods.map((m, i) => (
                <li key={m.id} className="border-b border-cream/12">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={i === active}
                    data-cursor="Brew"
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-[0.625rem] tracking-[0.2em] transition-colors duration-400",
                          i === active ? "text-ember" : "text-cream/30",
                        )}
                      >
                        {m.index}
                      </span>
                      <span
                        className={cn(
                          "font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-none tracking-[-0.02em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          i === active
                            ? "translate-x-1 text-cream"
                            : "text-cream/35 group-hover:translate-x-1 group-hover:text-cream/70",
                        )}
                      >
                        {m.name}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[0.625rem] tracking-[0.18em] transition-colors duration-400",
                        i === active ? "text-cream/60" : "text-cream/20",
                      )}
                    >
                      {m.time}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-sm text-sm leading-[1.8] text-cream/60">{method.body}</p>
          </div>

          {/* Detail */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink sm:aspect-[3/2]">
              <div data-coffee-img key={method.id} className="absolute inset-0">
                <Image
                  src={img(method.image)}
                  alt={method.name}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  quality={80}
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
              <div className="grain-layer" />
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              {[
                { k: "Origin", v: method.origin },
                { k: "Roast", v: method.roast },
                { k: "Method", v: method.method },
                { k: "Notes", v: method.notes.join(" · ") },
              ].map((spec) => (
                <div key={spec.k} data-spec>
                  <dt className="eyebrow mb-2 text-cream/35">{spec.k}</dt>
                  <dd className="text-[0.8125rem] leading-relaxed text-cream/80">{spec.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

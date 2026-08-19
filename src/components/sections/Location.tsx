"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { openingHours, restaurant } from "@/data/restaurant";
import { useIsClient } from "@/hooks/useIsClient";
import AnimatedText from "@/components/core/AnimatedText";
import { cn } from "@/lib/utils";

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Where and when. The map is drawn rather than embedded — no third-party
 * script, no API key, and it matches the rest of the page.
 */
export default function Location() {
  const root = useRef<HTMLElement>(null);

  // The clock is external state: read it during render, but only once hydrated,
  // so the server and client markup always agree.
  const isClient = useIsClient();
  const now = isClient ? new Date() : null;
  const today = now ? now.getDay() : null;

  const openNow = (() => {
    if (!now) return null;
    const hours = openingHours.find((h) => h.index === now.getDay());
    if (!hours || hours.closed) return false;
    const mins = now.getHours() * 60 + now.getMinutes();
    const close = hours.close === "00:00" ? 24 * 60 : toMinutes(hours.close);
    return mins >= toMinutes(hours.open) && mins < close;
  })();

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el.querySelectorAll("[data-road]"),
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.1,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: { trigger: el.querySelector("[data-map]"), start: "top 80%", once: true },
        },
      );

      gsap.fromTo(
        el.querySelector("[data-pin]"),
        { scale: 0, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.9,
          ease: "back.out(1.8)",
          delay: 0.5,
          scrollTrigger: { trigger: el.querySelector("[data-map]"), start: "top 80%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} id="contact" className="relative bg-ink py-[clamp(5rem,14vh,9rem)]">
      <div className="container-edge">
        <div className="mb-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-7 flex items-center gap-4">
              <span className="eyebrow text-cream/40">14</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">Visit</span>
            </div>
            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-cream"
            >
              Find us.
            </AnimatedText>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-4">
            <p className="text-sm leading-[1.8] text-cream/55">
              The old pottery is set back from the street behind a brick arch.
              If you reach the canal you have gone too far.
            </p>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Drawn map */}
          <div className="lg:col-span-7">
            <div
              data-map
              className="relative aspect-[3/4] overflow-hidden border border-cream/10 bg-soot sm:aspect-[16/10]"
            >
              <svg
                viewBox="0 0 800 500"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label={`Stylised map showing ${restaurant.name} on ${restaurant.address.line1}`}
              >
                {/* blocks */}
                <g fill="var(--color-ash)" opacity="0.6">
                  <rect x="40" y="40" width="180" height="120" />
                  <rect x="250" y="40" width="150" height="90" />
                  <rect x="470" y="60" width="200" height="140" />
                  <rect x="60" y="300" width="160" height="150" />
                  <rect x="560" y="300" width="190" height="160" />
                </g>

                {/* the canal */}
                <path
                  data-road
                  d="M0 250 C 160 210, 300 300, 460 262 S 700 210, 800 240"
                  fill="none"
                  stroke="var(--color-sage)"
                  strokeWidth="14"
                  opacity="0.4"
                />

                {/* roads */}
                <g stroke="var(--color-stone)" strokeWidth="2.5" opacity="0.62" fill="none">
                  <path data-road d="M0 190 H800" />
                  <path data-road d="M0 330 H800" />
                  <path data-road d="M235 0 V500" />
                  <path data-road d="M440 0 V500" />
                  <path data-road d="M690 0 V500" />
                </g>

                {/* street names */}
                <g
                  fill="var(--color-stone)"
                  opacity="0.6"
                  fontSize="15"
                  fontFamily="var(--font-mono)"
                  letterSpacing="2"
                >
                  <text x="16" y="182">ARDEN ROW</text>
                  <text x="452" y="322">FOUNDRY ST</text>
                  <text x="248" y="470">KILN LANE</text>
                  <text x="620" y="246" opacity="0.7">THE CUT</text>
                </g>

                {/* the venue */}
                <g data-pin transform="translate(335 395)" style={{ transformOrigin: "335px 395px" }}>
                  <circle r="34" fill="var(--color-ember)" opacity="0.12" />
                  <circle r="18" fill="var(--color-ember)" opacity="0.2" />
                  <circle r="6" fill="var(--color-ember)" />
                  <text
                    x="0"
                    y="52"
                    textAnchor="middle"
                    fill="var(--color-cream)"
                    fontSize="16"
                    fontFamily="var(--font-mono)"
                    letterSpacing="3"
                  >
                    CLAY &amp; EMBER
                  </text>
                </g>
              </svg>

              <div className="grain-layer" />

              <div className="absolute bottom-4 left-4 hidden gap-4 sm:flex">
                <span className="font-mono text-[0.625rem] tracking-[0.2em] text-cream/40">
                  {restaurant.coordinates.lat}
                </span>
                <span className="font-mono text-[0.625rem] tracking-[0.2em] text-cream/40">
                  {restaurant.coordinates.lng}
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div>
                <p className="eyebrow mb-2 text-cream/35">Address</p>
                <address className="not-italic text-sm leading-relaxed text-cream/80">
                  {restaurant.address.line1}
                  <br />
                  {restaurant.address.line2}
                  <br />
                  {restaurant.address.district} {restaurant.address.postcode}
                </address>
              </div>
              <div>
                <p className="eyebrow mb-2 text-cream/35">Telephone</p>
                <a
                  href={restaurant.contact.phoneHref}
                  className="inline-block py-2 text-sm text-cream/80 underline-offset-4 transition-colors hover:text-ember hover:underline"
                >
                  {restaurant.contact.phoneLabel}
                </a>
              </div>
              <div>
                <p className="eyebrow mb-2 text-cream/35">Email</p>
                <a
                  href={restaurant.contact.emailHref}
                  className="inline-block break-words py-2 text-sm text-cream/80 underline-offset-4 transition-colors hover:text-ember hover:underline"
                >
                  {restaurant.contact.emailLabel}
                </a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <p className="eyebrow text-cream/70">Opening hours</p>
              {openNow !== null && (
                <span
                  className={cn(
                    "flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em]",
                    openNow ? "text-sage" : "text-cream/40",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      openNow ? "bg-sage" : "bg-cream/30",
                    )}
                  />
                  {openNow ? "OPEN NOW" : "CLOSED"}
                </span>
              )}
            </div>

            <ul className="border-t border-cream/12">
              {openingHours.map((h) => {
                const isToday = today === h.index;
                return (
                  <li
                    key={h.day}
                    className={cn(
                      "flex items-baseline justify-between gap-4 border-b border-cream/12 py-4 transition-colors",
                      isToday && "bg-cream/[0.04] px-3",
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        className={cn(
                          "font-mono text-[0.625rem] tracking-[0.2em]",
                          isToday ? "text-ember" : "text-cream/40",
                        )}
                      >
                        {h.short}
                      </span>
                      {h.note && (
                        <span className="hidden text-[0.6875rem] text-cream/35 sm:inline">
                          {h.note}
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-xs tabular-nums",
                        isToday ? "text-cream" : "text-cream/55",
                      )}
                    >
                      {h.closed ? "Closed" : `${h.open} — ${h.close}`}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 text-[0.8125rem] leading-relaxed text-cream/45">
              The kitchen stops an hour before close. Coffee and the counter run
              all day, every day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

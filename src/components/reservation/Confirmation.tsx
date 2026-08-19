"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img } from "@/lib/images";
import { restaurant } from "@/data/restaurant";
import { formatLongDate } from "@/lib/utils";
import Button from "@/components/core/Button";

type Props = {
  date: Date;
  time: string;
  guests: number;
  name: string;
  reference: string;
  onReset: () => void;
};

/**
 * The payoff. The room comes up slowly behind the details, a single stroke
 * draws itself, and the summary settles line by line.
 */
export default function Confirmation({
  date,
  time,
  guests,
  name,
  reference,
  onReset,
}: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const q = gsap.utils.selector(el);
      const stroke = el.querySelector<SVGPathElement>("[data-check]");

      if (reduced) {
        gsap.set([q("[data-line]"), q("[data-bg]")], { autoAlpha: 1, y: 0 });
        if (stroke) stroke.style.strokeDashoffset = "0";
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(q("[data-bg]"), { autoAlpha: 0, scale: 1.14 }, { autoAlpha: 1, scale: 1, duration: 2.4, ease: "power2.out" })
        .fromTo(
          q("[data-ring]"),
          { scale: 0.5, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.8, ease: "back.out(1.7)" },
          0.15,
        );

      if (stroke) {
        const len = stroke.getTotalLength();
        gsap.set(stroke, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(stroke, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, 0.55);
      }

      tl.fromTo(
        q("[data-line]"),
        { autoAlpha: 0, y: 26 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09 },
        0.7,
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative isolate overflow-hidden bg-ink">
      <div data-bg className="absolute inset-0 opacity-0">
        <Image
          src={img("space-window")}
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="object-cover"
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-ink/88" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        <div className="grain-layer" />
      </div>

      <div className="container-edge relative py-[clamp(4rem,12vh,8rem)]">
        <div className="mx-auto max-w-2xl text-center">
          <div data-ring className="mx-auto mb-10 flex h-16 w-16 items-center justify-center rounded-full border border-ember/60">
            <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
              <path
                data-check
                d="M7 16.5 L13.5 22.5 L25 10"
                fill="none"
                stroke="var(--color-ember)"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p data-line className="eyebrow mb-6 text-cream/45">
            Reservation confirmed
          </p>

          <h2
            data-line
            className="font-display text-[clamp(2.5rem,7vw,5rem)] font-light leading-[0.9] tracking-[-0.03em] text-cream"
          >
            Table reserved.
          </h2>

          <p data-line className="mx-auto mt-6 max-w-md text-sm leading-[1.8] text-cream/60">
            Thank you, {name.split(" ")[0] || "friend"}. We have your table on the book
            and will send a note to confirm.
          </p>

          <dl
            data-line
            className="mx-auto mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-8 border-y border-cream/12 py-10 text-left sm:grid-cols-4"
          >
            {[
              { k: "Date", v: formatLongDate(date) },
              { k: "Time", v: time },
              { k: "Guests", v: `${guests}${guests > 8 ? "+" : ""}` },
              { k: "Reference", v: reference },
            ].map((row) => (
              <div key={row.k}>
                <dt className="eyebrow mb-2 text-cream/35">{row.k}</dt>
                <dd className="font-display text-lg font-light leading-tight text-cream">
                  {row.v}
                </dd>
              </div>
            ))}
          </dl>

          <p data-line className="mt-10 font-display text-xl tracking-[0.02em] text-cream/85">
            CLAY <span className="text-ember">&amp;</span> EMBER
          </p>
          <p data-line className="eyebrow mt-2 text-cream/35">
            {restaurant.address.line1} · {restaurant.address.district}
          </p>

          <div data-line className="mt-12 flex flex-col items-center gap-5">
            <Button variant="outline" size="lg" onClick={onReset} magnetic>
              Back to the restaurant
            </Button>

            {/* This is a design demonstration — say so plainly. */}
            <p className="max-w-sm font-mono text-[0.625rem] leading-relaxed tracking-[0.12em] text-cream/50">
              DEMONSTRATION ONLY — THIS IS A CONCEPT SITE WITH NO BOOKING SYSTEM
              BEHIND IT. NO TABLE HAS BEEN HELD AND NO EMAIL WILL BE SENT.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

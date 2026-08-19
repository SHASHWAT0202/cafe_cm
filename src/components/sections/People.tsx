"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { people } from "@/data/team";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

/**
 * The founders, laid out as an editorial spread. The lead portrait carries
 * the philosophy and a written signature; the others sit as a footnote pair.
 */
export default function People() {
  const root = useRef<HTMLElement>(null);
  const [lead, ...rest] = people;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el.querySelector("[data-portrait-img]"),
        { scale: 1.2, yPercent: -3 },
        {
          scale: 1,
          yPercent: 3,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      gsap.fromTo(
        el.querySelector("[data-signature]"),
        { autoAlpha: 0, y: 18, rotate: -4 },
        {
          autoAlpha: 1,
          y: 0,
          rotate: -2.5,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el.querySelector("[data-signature]"), start: "top 88%", once: true },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-paper text-ink py-[clamp(5rem,14vh,9rem)]">
      <div className="container-edge">
        <div className="mb-14 lg:mb-20">
          <div className="mb-7 flex items-center gap-4">
            <span className="eyebrow text-ink/40">10</span>
            <span aria-hidden className="h-px w-10 bg-ink/20" />
            <span className="eyebrow text-ink/40">Who cooks</span>
          </div>
          <AnimatedText
            as="h2"
            className="max-w-4xl font-display text-[clamp(2.25rem,5.6vw,4.75rem)] font-light leading-[0.94] tracking-[-0.03em] text-ink"
          >
            The people behind the table.
          </AnimatedText>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-linen">
              <div data-portrait-img className="absolute inset-0 scale-[1.08]">
                <Image
                  src={img(lead.image)}
                  alt={`${lead.name}, ${lead.role}`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  quality={80}
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between">
              <span className="eyebrow text-ink/45">{lead.name}</span>
              <span className="eyebrow text-ink/35">{lead.since}</span>
            </figcaption>
          </figure>

          {/* Story */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
            <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light italic leading-[1.15] tracking-[-0.02em] text-ink">
              &ldquo;{lead.philosophy}&rdquo;
            </p>

            <div className="mt-8 space-y-5 border-t border-ink/12 pt-8">
              {lead.story.map((para) => (
                <p key={para.slice(0, 24)} className="max-w-xl text-[0.9375rem] leading-[1.8] text-ink/65">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-10 flex items-end justify-between gap-8">
              <div>
                <p className="eyebrow text-ink/40">{lead.role}</p>
              </div>
              <p
                data-signature
                className="font-display text-[clamp(2rem,4vw,3rem)] font-light italic leading-none text-ember"
                style={{ transform: "rotate(-2.5deg)" }}
              >
                {lead.signature}
              </p>
            </div>
          </div>
        </div>

        {/* The rest of the team, as a footnote */}
        <div className="mt-16 grid gap-8 border-t border-ink/12 pt-10 sm:grid-cols-2 lg:mt-24">
          {rest.map((p) => (
            <article key={p.id} className="flex gap-5">
              <div className="relative h-24 w-20 flex-none overflow-hidden bg-linen sm:h-28 sm:w-24">
                <Image
                  src={img(p.image)}
                  alt={`${p.name}, ${p.role}`}
                  fill
                  sizes="96px"
                  quality={70}
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-light text-ink">{p.name}</h3>
                <p className="eyebrow mt-1.5 text-ink/40">{p.role}</p>
                <p className="mt-3 max-w-sm text-[0.8125rem] leading-relaxed text-ink/60">
                  {p.story[0]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

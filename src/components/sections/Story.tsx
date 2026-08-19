"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { storyFragments } from "@/data/story";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";
import { cn } from "@/lib/utils";

/**
 * The origin story, assembled fragment by fragment: a line, then a picture,
 * then a date, the way you would actually be told it.
 */
export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>("[data-fragment-img]", el).forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "power4.inOut",
            scrollTrigger: { trigger: frame, start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          frame.querySelector("img"),
          { scale: 1.25 },
          {
            scale: 1,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: { trigger: frame, start: "top 85%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-detail]", el).forEach((d) => {
        gsap.fromTo(
          d,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: d, start: "top 88%", once: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="story" className="relative bg-paper text-ink py-[clamp(5rem,14vh,9rem)]">
      <div className="container-edge">
        <div className="mb-16 flex items-center gap-4 lg:mb-24">
          <span className="eyebrow text-ink/40">11</span>
          <span aria-hidden className="h-px w-10 bg-ink/20" />
          <span className="eyebrow text-ink/40">Our story</span>
        </div>

        <div className="space-y-14 lg:space-y-24">
          {storyFragments.map((f, i) => {
            if (f.kind === "line") {
              return (
                <AnimatedText
                  key={i}
                  as="p"
                  split="lines"
                  className={cn(
                    "font-display font-light tracking-[-0.03em] text-ink",
                    f.emphasis
                      ? "mx-auto max-w-4xl text-center text-[clamp(2rem,5.4vw,4.25rem)] leading-[0.98]"
                      : "max-w-2xl text-[clamp(1.375rem,2.8vw,2.25rem)] leading-[1.2]",
                    !f.emphasis && i % 3 === 1 && "ml-auto text-right",
                  )}
                >
                  {f.text}
                </AnimatedText>
              );
            }

            if (f.kind === "detail") {
              return (
                <div
                  key={i}
                  data-detail
                  className="mx-auto flex w-fit items-baseline gap-5 border-y border-ink/12 px-6 py-4 opacity-0"
                >
                  <span className="eyebrow text-ink/40">{f.label}</span>
                  <span className="font-display text-2xl font-light text-ember">{f.value}</span>
                </div>
              );
            }

            return (
              <figure
                key={i}
                className={cn(
                  f.align === "full" && "w-full",
                  f.align === "left" && "w-full sm:w-[72%] lg:w-[52%]",
                  f.align === "right" && "ml-auto w-full sm:w-[72%] lg:w-[52%]",
                )}
              >
                <div
                  data-fragment-img
                  className={cn(
                    "relative overflow-hidden bg-linen",
                    f.align === "full" ? "aspect-[16/9]" : "aspect-[4/3]",
                  )}
                >
                  <Image
                    src={img(f.image)}
                    alt={f.caption}
                    fill
                    sizes={f.align === "full" ? "100vw" : "(max-width: 1023px) 100vw, 52vw"}
                    quality={80}
                    className="object-cover"
                    placeholder="blur"
                  />
                </div>
                <figcaption className="mt-3 eyebrow text-ink/40">{f.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

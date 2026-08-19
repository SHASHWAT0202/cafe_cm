"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { gallery } from "@/data/gallery";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

/**
 * A masonry of mixed formats on wide screens, a swipeable rail on a phone.
 * Selecting a frame opens it large, with the keyboard wired up.
 */
export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const step = useCallback((delta: number) => {
    setOpen((i) => (i === null ? null : (i + delta + gallery.length) % gallery.length));
  }, []);

  useEffect(() => {
    if (open === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, step]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.utils.toArray<HTMLElement>("[data-shot]", el).forEach((shot) => {
        gsap.fromTo(
          shot,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: { trigger: shot, start: "top 92%", once: true },
          },
        );
      });
    },
    { scope: root },
  );

  const current = open === null ? null : gallery[open];

  return (
    <section ref={root} id="gallery" className="relative bg-ink py-[clamp(5rem,14vh,9rem)]">
      <div className="container-edge">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="eyebrow text-cream/40">15</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">Gallery</span>
            </div>
            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-cream"
            >
              A year in the room.
            </AnimatedText>
          </div>
          <p className="eyebrow text-cream/30 lg:pb-3">Swipe · or open a frame</p>
        </div>
      </div>

      <div className="rail-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 md:block md:columns-2 md:gap-5 md:space-y-5 md:overflow-visible md:pb-0 lg:columns-3">
        {gallery.map((shot, i) => (
          <button
            key={shot.id}
            data-shot
            onClick={() => setOpen(i)}
            data-cursor="View"
            aria-label={`Open ${shot.caption}`}
            className="group relative block w-[76vw] flex-none snap-center overflow-hidden text-left sm:w-[52vw] md:mb-5 md:w-full md:break-inside-avoid"
          >
            <Image
              src={img(shot.image)}
              alt={shot.caption}
              sizes="(max-width: 767px) 76vw, (max-width: 1023px) 48vw, 32vw"
              quality={80}
              placeholder="blur"
              className="h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
            />
            <span aria-hidden className="grain-layer" />

            {/* caption arrives on hover */}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="font-display text-base text-cream">{shot.caption}</span>
              <span className="eyebrow shrink-0 text-cream/50">{shot.meta}</span>
            </span>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-10"
          onClick={() => setOpen(null)}
        >
          <div
            className="relative max-h-full w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto max-h-[76svh] w-fit">
              <Image
                src={img(current.image)}
                alt={current.caption}
                sizes="90vw"
                quality={88}
                placeholder="blur"
                className="max-h-[76svh] w-auto object-contain"
              />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-6">
              <div>
                <p className="font-display text-lg text-cream">{current.caption}</p>
                <p className="eyebrow mt-1.5 text-cream/40">{current.meta}</p>
              </div>
              <span className="font-mono text-[0.625rem] tracking-[0.2em] text-cream/40">
                {String((open ?? 0) + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-cream/60"
              >
                <span aria-hidden>←</span>
              </button>
              <button
                onClick={() => step(1)}
                aria-label="Next image"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-cream/60"
              >
                <span aria-hidden>→</span>
              </button>
            </div>

            <button
              ref={closeRef}
              onClick={() => setOpen(null)}
              aria-label="Close gallery"
              className="absolute -top-2 right-0 flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-cream/60 sm:-top-4"
            >
              <span aria-hidden>✕</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

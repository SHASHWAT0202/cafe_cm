"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img, type ImageKey } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

type Room = { id: string; name: string; note: string; meta: string; image: ImageKey };

const ROOMS: Room[] = [
  {
    id: "r1",
    name: "THE COUNTER",
    note: "Walk in, order at the bench, sit where you like.",
    meta: "Ground floor — all day",
    image: "space-cafe",
  },
  {
    id: "r2",
    name: "THE LONG BAR",
    note: "Twelve stools, low light, and the last orders of the night.",
    meta: "Evening — from 17:30",
    image: "hero-room",
  },
  {
    id: "r3",
    name: "THE BACK ROOM",
    note: "Behind the old kiln door, for tables too big to seat out front.",
    meta: "Private — up to 18",
    image: "space-window",
  },
];

/**
 * The space, walked rather than toured. Each room wipes in from the side and
 * takes the name with it, so the scroll reads as moving through a building.
 */
export default function Walkthrough() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const rooms = gsap.utils.toArray<HTMLElement>("[data-room]", el);
      const names = gsap.utils.toArray<HTMLElement>("[data-name]", el);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || rooms.length < 2) return;


      gsap.set(rooms.slice(1), { clipPath: "inset(0% 0% 0% 100%)" });
      gsap.set(names.slice(1), { autoAlpha: 0, xPercent: 6 });

      const stage = el.querySelector<HTMLElement>("[data-stage]");
      if (!stage) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          // Trigger on the stage, not the section — the heading above it would
          // otherwise offset the pin and leave the rooms hanging below the fold.
          trigger: stage,
          start: "top top",
          end: () => `+=${(rooms.length - 1) * 110}%`,
          pin: stage,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      rooms.slice(1).forEach((room, i) => {
        tl.to(room, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power2.inOut" }, i)
          .fromTo(
            room.querySelector("[data-room-img]"),
            { xPercent: 12, scale: 1.14 },
            { xPercent: 0, scale: 1, duration: 1.2, ease: "power2.out" },
            i,
          )
          .to(rooms[i].querySelector("[data-room-img]"), { xPercent: -8, duration: 1, ease: "none" }, i)
          .to(names[i], { autoAlpha: 0, xPercent: -6, duration: 0.35, ease: "power2.in" }, i + 0.1)
          .to(names[i + 1], { autoAlpha: 1, xPercent: 0, duration: 0.5, ease: "power3.out" }, i + 0.5);
      });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="space" className="relative bg-ink">
      {/* Heading */}
      <div className="container-edge pb-[clamp(3rem,8vh,6rem)] pt-[clamp(5rem,14vh,9rem)]">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-7 flex items-center gap-4">
              <span className="eyebrow text-cream/40">08</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">The space</span>
            </div>
            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2.25rem,5.6vw,4.75rem)] font-light leading-[0.92] tracking-[-0.03em] text-cream"
            >
              Come for the food. Stay for the space.
            </AnimatedText>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-4">
            <p className="max-w-sm text-sm leading-[1.8] text-cream/55">
              A hundred years of clay dust, one four-storey chimney, and as
              little else as we could get away with. The building did most of
              the work — we mainly took things out.
            </p>
          </div>
        </div>
      </div>

      {/* Walk */}
      <div data-stage className="relative overflow-hidden motion-safe:h-svh">
        {ROOMS.map((room, i) => (
          /* Each room owns its caption, so with reduced motion the whole
             section simply stacks instead of relying on the wipe. */
          <article
            key={room.id}
            className="relative h-[70svh] motion-safe:absolute motion-safe:inset-0 motion-safe:h-auto"
          >
            <div data-room className="absolute inset-0">
              <div data-room-img className="absolute inset-0 scale-[1.04]">
                <Image
                  src={img(room.image)}
                  alt={room.name.toLowerCase()}
                  fill
                  sizes="100vw"
                  quality={80}
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
              <div className="absolute inset-0 bg-ink/45" />
              <div className="absolute inset-0 bg-gradient-to-tr from-ink/90 via-ink/25 to-ink/50" />
              <div className="grain-layer" />
            </div>

            <div data-name className="absolute inset-0 flex flex-col justify-center">
              <div className="container-edge">
                <p className="eyebrow mb-5 text-cream/50">
                  {String(i + 1).padStart(2, "0")} / {String(ROOMS.length).padStart(2, "0")} —{" "}
                  {room.meta}
                </p>
                <h3 className="font-display text-[clamp(2.75rem,10vw,8rem)] font-light leading-[0.88] tracking-[-0.04em] text-cream">
                  {room.name}
                </h3>
                <p className="mt-6 max-w-sm text-sm leading-[1.8] text-cream/65">{room.note}</p>
              </div>
            </div>
          </article>
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden pb-10 motion-safe:block">
          <div className="container-edge flex justify-end">
            <span className="eyebrow text-cream/30">Keep scrolling</span>
          </div>
        </div>
      </div>
    </section>
  );
}

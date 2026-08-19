"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { navLinks, restaurant, openingHours } from "@/data/restaurant";
import { img } from "@/lib/images";

type Props = {
  open: boolean;
  onNavigate: (href: string) => void;
};

/**
 * Full-screen navigation. The panel wipes down as one sheet, then the links
 * arrive line by line — closer to a title sequence than a dropdown.
 */
export default function MobileMenu({ open, onNavigate }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const panel = el.querySelector("[data-panel]");
      const items = el.querySelectorAll("[data-item]");
      const foot = el.querySelectorAll("[data-foot]");
      const media = el.querySelector("[data-media]");

      gsap.set(el, { autoAlpha: 0 });

      tl.current = gsap
        .timeline({ paused: true })
        .set(el, { autoAlpha: 1 })
        .fromTo(
          panel,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "power4.inOut" },
        )
        .fromTo(
          items,
          { yPercent: 110, rotate: 2 },
          { yPercent: 0, rotate: 0, duration: 0.85, stagger: 0.07, ease: "power4.out" },
          "-=0.45",
        )
        .fromTo(media, { autoAlpha: 0, scale: 1.15 }, { autoAlpha: 1, scale: 1, duration: 1 }, "-=0.7")
        .fromTo(foot, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06 }, "-=0.5");
    },
    { scope: root },
  );

  useGSAP(
    () => {
      if (!tl.current) return;
      if (open) tl.current.timeScale(1).play();
      else tl.current.timeScale(1.7).reverse();
    },
    { dependencies: [open] },
  );

  const today = openingHours.find((h) => h.index === new Date().getDay());

  return (
    <div
      ref={root}
      id="mobile-menu"
      className="invisible fixed inset-0 z-[200] lg:hidden"
      aria-hidden={!open}
    >
      <div data-panel className="absolute inset-0 bg-ink">
        <div data-media className="absolute inset-x-0 bottom-0 h-[38%] opacity-0">
          <Image
            src={img("hero-room")}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-35"
            placeholder="blur"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        </div>

        <div className="container-edge relative flex h-full flex-col justify-between pb-10 pt-28">
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href} className="overflow-hidden">
                  <button
                    data-item
                    onClick={() => onNavigate(link.href)}
                    tabIndex={open ? 0 : -1}
                    className="block w-full py-1.5 text-left font-display text-[clamp(2.5rem,13vw,4rem)] leading-[1.02] text-cream"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="overflow-hidden pt-4">
                <button
                  data-item
                  onClick={() => onNavigate("#reserve")}
                  tabIndex={open ? 0 : -1}
                  className="flex w-full items-center gap-4 py-1.5 text-left font-display text-[clamp(2.5rem,13vw,4rem)] leading-[1.02] text-ember"
                >
                  Reserve
                  <span aria-hidden className="mt-2 text-2xl">→</span>
                </button>
              </li>
            </ul>
          </nav>

          <div className="relative space-y-5">
            <div data-foot className="h-px w-full bg-cream/12" />
            <div data-foot className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow mb-2 text-cream/40">Today</p>
                <p className="font-mono text-sm text-cream/80">
                  {today?.closed ? "Closed" : `${today?.open} — ${today?.close}`}
                </p>
              </div>
              <div className="text-right">
                <p className="eyebrow mb-2 text-cream/40">Find us</p>
                <p className="font-mono text-sm leading-relaxed text-cream/80">
                  {restaurant.address.line1}
                  <br />
                  {restaurant.address.district}
                </p>
              </div>
            </div>
            <a
              data-foot
              href={restaurant.contact.phoneHref}
              tabIndex={open ? 0 : -1}
              className="eyebrow block text-cream/50"
            >
              {restaurant.contact.phoneLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

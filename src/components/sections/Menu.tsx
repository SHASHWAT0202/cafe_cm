"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { menuCategories, menuItems, type MenuCategory } from "@/data/menu";
import { restaurant } from "@/data/restaurant";
import { img } from "@/lib/images";
import { DietaryBadge } from "@/components/core/Badge";
import AnimatedText from "@/components/core/AnimatedText";
import { cn } from "@/lib/utils";

type Filter = MenuCategory | "all";

/**
 * The menu proper. Set on paper rather than in the dark, so arriving here
 * feels like being handed something printed. On a mouse the dish appears in a
 * plate that trails the pointer; on touch it opens beneath the row.
 */
export default function Menu() {
  const root = useRef<HTMLElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [hovered, setHovered] = useState<string | null>(null);
  const [openMobile, setOpenMobile] = useState<string | null>(null);

  const visible = menuItems.filter((m) => filter === "all" || m.category === filter);

  /* Pointer-following plate (desktop only) */
  useGSAP(
    () => {
      const plate = plateRef.current;
      const el = root.current;
      if (!plate || !el) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      const xTo = gsap.quickTo(plate, "x", { duration: 0.65, ease: "power3" });
      const yTo = gsap.quickTo(plate, "y", { duration: 0.65, ease: "power3" });

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
      };

      el.addEventListener("pointermove", onMove);
      return () => el.removeEventListener("pointermove", onMove);
    },
    { scope: root },
  );

  /* Show/hide the plate */
  useGSAP(
    () => {
      const plate = plateRef.current;
      if (!plate) return;
      gsap.to(plate, {
        autoAlpha: hovered ? 1 : 0,
        scale: hovered ? 1 : 0.9,
        duration: 0.5,
        ease: "power3.out",
      });
    },
    { dependencies: [hovered] },
  );

  /* Rows arrive as the list scrolls in, and again on every filter change */
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const rows = el.querySelectorAll("[data-row]");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(rows, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        rows,
        { autoAlpha: 0, y: 22 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.035, ease: "power3.out" },
      );
    },
    { dependencies: [filter], scope: root },
  );

  const hoveredItem = menuItems.find((m) => m.id === hovered);

  return (
    <section
      ref={root}
      id="menu"
      className="relative overflow-hidden bg-paper text-ink"
    >
      {/* the sheet edge — a quiet page turn into the menu */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-ink/10" />

      <div className="container-edge py-[clamp(5rem,14vh,9rem)]">
        <div className="flex flex-col gap-8 border-b border-ink/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="eyebrow text-ink/40">06</span>
              <span aria-hidden className="h-px w-10 bg-ink/20" />
              <span className="eyebrow text-ink/40">The menu</span>
            </div>
            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2.25rem,5.4vw,4.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-ink"
            >
              Written each morning.
            </AnimatedText>
          </div>

          <p className="max-w-xs text-sm leading-[1.8] text-ink/55">
            What follows is a sample. The card changes with the growers, the
            season, and what the fire is good for that week.
          </p>
        </div>

        {/* Filters */}
        <div className="rail-scroll -mx-[var(--gutter)] mt-8 flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
          {menuCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id as Filter)}
              aria-pressed={filter === c.id}
              className={cn(
                "eyebrow flex-none rounded-full border px-5 py-2.5 transition-colors duration-400",
                filter === c.id
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/18 text-ink/55 hover:border-ink/50 hover:text-ink",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Items */}
        <ul className="mt-10">
          {visible.map((item) => {
            const isOpen = openMobile === item.id;
            return (
              <li key={item.id} data-row className="border-b border-ink/10">
                <div
                  onMouseEnter={() => setHovered(item.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="group relative"
                >
                  <button
                    onClick={() => setOpenMobile((p) => (p === item.id ? null : item.id))}
                    aria-expanded={isOpen}
                    data-cursor="View"
                    className="flex w-full items-baseline gap-5 py-6 text-left sm:gap-8"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-[clamp(1.25rem,2.4vw,1.875rem)] font-light leading-tight tracking-[-0.015em] text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                          {item.name}
                        </h3>
                        {item.signature && (
                          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-ember">
                            Signature
                          </span>
                        )}
                        {item.dietary?.map((d) => (
                          <DietaryBadge key={d} code={d} tone="dark" />
                        ))}
                      </div>
                      <p className="mt-1.5 max-w-xl text-[0.8125rem] leading-relaxed text-ink/55">
                        {item.description}
                      </p>
                    </div>

                    {/* leaders, the way a printed card sets them */}
                    <span
                      aria-hidden
                      className="mb-1 hidden h-px flex-1 self-end bg-ink/15 sm:block"
                    />

                    <span className="font-display text-base tabular-nums text-ink sm:text-lg">
                      {restaurant.currency}
                      {item.price.toFixed(2).replace(/\.00$/, "")}
                    </span>
                  </button>

                  {/* touch: the dish opens under the row */}
                  <div
                    className={cn(
                      "grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="min-h-0">
                      <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={img(item.image)}
                          alt={item.name}
                          fill
                          sizes="100vw"
                          quality={70}
                          className="object-cover"
                          placeholder="blur"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 max-w-xl font-mono text-[0.625rem] leading-relaxed tracking-[0.14em] text-ink/35">
          VE VEGAN · V VEGETARIAN · GF GLUTEN FREE · N CONTAINS NUTS. PLEASE TELL US
          ABOUT ALLERGIES — THE KITCHEN HANDLES ALL MAJOR ALLERGENS.
        </p>
      </div>

      {/* the trailing plate */}
      <div
        ref={plateRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-30 hidden lg:block"
        style={{ opacity: 0, visibility: "hidden" }}
      >
        <div className="relative -ml-[9rem] -mt-[7rem] h-[18rem] w-[13.5rem] overflow-hidden bg-ink/5 shadow-[0_30px_80px_-30px_rgba(20,16,13,0.55)]">
          {hoveredItem && (
            <Image
              key={hoveredItem.id}
              src={img(hoveredItem.image)}
              alt=""
              fill
              sizes="220px"
              quality={70}
              className="object-cover"
              placeholder="blur"
            />
          )}
        </div>
      </div>
    </section>
  );
}

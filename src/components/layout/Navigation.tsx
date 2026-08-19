"use client";

import { useRef, useState, useEffect } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { navLinks, restaurant } from "@/data/restaurant";
import { scrollToSection, getLenis } from "@/components/core/SmoothScroll";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useGSAP(
    () => {
      const el = navRef.current;
      if (!el) return;

      // Slide the bar away while descending, bring it back on any upward intent.
      const st = ScrollTrigger.create({
        start: "top -120",
        end: 99999,
        onUpdate: (self) => {
          setScrolled(self.scroll() > 120);
          const hide = self.direction === 1 && self.scroll() > 400;
          gsap.to(el, {
            yPercent: hide ? -140 : 0,
            duration: 0.65,
            ease: "power3.out",
            overwrite: true,
          });
        },
      });
      return () => st.kill();
    },
    { scope: navRef },
  );

  // The overlay owns the scroll while it is open.
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.classList.add("lenis-stopped");
    } else {
      lenis?.start();
      document.documentElement.classList.remove("lenis-stopped");
    }
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    // Let the overlay finish closing before the page moves under it.
    window.setTimeout(() => scrollToSection(href), open ? 620 : 0);
  };

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-colors duration-700",
          scrolled && !open ? "bg-ink/70 backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div
          className={cn(
            "container-edge flex items-center justify-between transition-all duration-700",
            scrolled ? "py-4" : "py-6 sm:py-8",
          )}
        >
          <button
            onClick={() => go("#top")}
            data-cursor="Top"
            className="group relative z-10 text-left"
            aria-label={`${restaurant.name} — back to top`}
          >
            <span className="block font-display text-base leading-none tracking-[0.02em] sm:text-lg">
              CLAY <span className="text-ember">&</span> EMBER
            </span>
            <span className="eyebrow mt-1.5 block text-cream/35 transition-colors duration-500 group-hover:text-cream/60">
              {restaurant.address.district}
            </span>
          </button>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => go(link.href)}
                data-cursor="Explore"
                className="group eyebrow py-3.5 text-cream/65 transition-colors duration-400 hover:text-cream"
              >
                <span className="relative block">
                  {link.label.toUpperCase()}
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-ember transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
                  />
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => go("#reserve")}
              data-cursor="Reserve"
              className="eyebrow hidden items-center gap-2.5 rounded-full border border-cream/25 px-5 py-2.5 text-cream transition-colors duration-500 hover:border-ember hover:bg-ember hover:text-paper sm:inline-flex"
            >
              Reserve
              <span aria-hidden className="h-1 w-1 rounded-full bg-ember transition-colors duration-500 group-hover:bg-paper" />
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-[210] flex h-11 w-11 items-center justify-center lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={cn(
                    "absolute left-0 block h-px w-6 bg-cream transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-px bg-cream transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]",
                    open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onNavigate={go} />
    </>
  );
}

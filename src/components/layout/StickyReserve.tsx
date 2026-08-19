"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToSection } from "@/components/core/SmoothScroll";

/**
 * Present, not insistent: appears once the hero is behind you and steps
 * aside while the reservation section itself is on screen.
 */
export default function StickyReserve() {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(true);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.set(el, { yPercent: 160, autoAlpha: 0 });

      const show = () => gsap.to(el, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out" });
      const hide = () => gsap.to(el, { yPercent: 160, autoAlpha: 0, duration: 0.5, ease: "power3.in" });

      const afterHero = ScrollTrigger.create({
        trigger: "#top",
        start: "bottom 70%",
        onEnter: () => { setHidden(false); show(); },
        onLeaveBack: () => { setHidden(true); hide(); },
      });

      // Stand down while the booking flow is actually in view.
      const atReserve = ScrollTrigger.create({
        trigger: "#reserve",
        start: "top 80%",
        end: "bottom top",
        onEnter: hide,
        onLeave: show,
        onEnterBack: hide,
        onLeaveBack: show,
      });

      return () => {
        afterHero.kill();
        atReserve.kill();
      };
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[90] p-4 sm:hidden"
    >
      <button
        onClick={() => scrollToSection("#reserve")}
        tabIndex={hidden ? -1 : 0}
        className="pointer-events-auto flex w-full items-center justify-between rounded-full bg-cream px-6 py-4 text-ink shadow-[0_10px_40px_-12px_rgba(0,0,0,0.9)]"
      >
        <span className="eyebrow">Reserve a table</span>
        <span aria-hidden className="font-mono text-xs">→</span>
      </button>
    </div>
  );
}

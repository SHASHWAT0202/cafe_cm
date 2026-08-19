"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/** Arm geometry, in px. Resting mark is compact; it opens over media. */
const REST = { gap: 5, len: 15 };
/* Over media the mark opens out into crop marks — longer strokes,
   wider gap — which also keeps it findable against busy photography. */
const OPEN = { shift: 8, scale: 1.35 };
/** 1px vanishes over busy photography; 1.5 still reads as a hairline. */
const W = 1.5;

/**
 * A registration mark rather than a follower: four hairlines around a gap,
 * tracking the pointer 1:1 with no lag or easing, the way a drafting cursor
 * would. Over anything carrying `data-cursor` the arms open outward and a
 * label sets beside it.
 *
 * The whole layer is `mix-blend-difference` over pure white, so it inverts
 * against whatever is underneath — the page alternates ink and paper sections
 * and a fixed-colour cursor would disappear on half of them.
 */
export default function Cursor() {
  const markRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const armRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const labelValue = useRef<string | null>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches) return;

    const mark = markRef.current;
    const labelEl = labelRef.current;
    const arms = armRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!mark || !labelEl || arms.length < 4) return;

    document.documentElement.classList.add("has-custom-cursor");

    // Instant tracking — a measuring instrument should not lag behind the hand.
    const setX = gsap.quickSetter(mark, "x", "px");
    const setY = gsap.quickSetter(mark, "y", "px");

    const [top, bottom, left, right] = arms;
    let shown = false;
    let withdrawn = false;

    const openTo = (open: boolean, duration = 0.42) => {
      const s = open ? OPEN.shift : 0;
      const sc = open ? OPEN.scale : 1;
      const ease = "power3.out";
      gsap.to(top, { y: -s, scaleY: sc, duration, ease });
      gsap.to(bottom, { y: s, scaleY: sc, duration, ease });
      gsap.to(left, { x: -s, scaleX: sc, duration, ease });
      gsap.to(right, { x: s, scaleX: sc, duration, ease });
    };

    const onMove = (e: PointerEvent) => {
      setX(e.clientX);
      setY(e.clientY);

      // Over a text field the native caret takes over; the mark withdraws.
      const target = e.target as HTMLElement | null;
      const typing = !!target?.closest?.("input, textarea, select");
      if (typing !== withdrawn) {
        withdrawn = typing;
        gsap.to(mark, { autoAlpha: typing ? 0 : 1, duration: 0.2 });
      }
      if (typing) return;

      if (!shown) {
        shown = true;
        gsap.to(mark, { autoAlpha: 1, duration: 0.25 });
      }

      const hit = target?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = hit?.dataset.cursor ?? null;
      if (next === labelValue.current) return;

      labelValue.current = next;
      setLabel(next);
      openTo(!!next, reduced.matches ? 0.001 : 0.42);
      gsap.to(labelEl, {
        autoAlpha: next ? 1 : 0,
        x: next ? 0 : -4,
        duration: reduced.matches ? 0.001 : 0.35,
        ease: "power3.out",
      });
    };

    const onLeave = () => {
      shown = false;
      gsap.to(mark, { autoAlpha: 0, duration: 0.2 });
    };
    // A press tightens the mark, then it returns to whatever state it was in.
    const onDown = () => gsap.to(arms, { scale: 0.55, duration: 0.15, ease: "power2.out" });
    const onUp = () => openTo(!!labelValue.current, 0.3);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      gsap.killTweensOf([mark, labelEl, ...arms]);
    };
  }, []);

  // Centring uses margins, not transform classes: GSAP owns `transform` on
  // these elements and would overwrite a Tailwind translate.
  const arm = "absolute bg-cream";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999] hidden mix-blend-difference lg:block"
    >
      <div ref={markRef} className="invisible absolute left-0 top-0 h-0 w-0">
        {/* four hairlines around a centre gap */}
        <span
          ref={(el) => { armRefs.current[0] = el; }}
          className={arm}
          style={{ left: 0, marginLeft: -W / 2, bottom: REST.gap, width: W, height: REST.len }}
        />
        <span
          ref={(el) => { armRefs.current[1] = el; }}
          className={arm}
          style={{ left: 0, marginLeft: -W / 2, top: REST.gap, width: W, height: REST.len }}
        />
        <span
          ref={(el) => { armRefs.current[2] = el; }}
          className={arm}
          style={{ top: 0, marginTop: -W / 2, right: REST.gap, height: W, width: REST.len }}
        />
        <span
          ref={(el) => { armRefs.current[3] = el; }}
          className={arm}
          style={{ top: 0, marginTop: -W / 2, left: REST.gap, height: W, width: REST.len }}
        />

        <span
          ref={labelRef}
          className="absolute left-8 top-0 whitespace-nowrap font-mono text-[0.5625rem] uppercase tracking-[0.22em] leading-none text-white opacity-0"
          style={{ marginTop: -4 }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

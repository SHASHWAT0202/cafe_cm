"use client";

import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Variant = "solid" | "ink" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Subtle pull toward the pointer. Reserved for primary calls to action. */
  magnetic?: boolean;
  arrow?: boolean;
};

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-sans uppercase tracking-[0.18em] transition-colors duration-500 disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  solid: "bg-cream text-ink hover:text-cream",
  ink: "bg-ink text-cream",
  outline: "border border-cream/25 text-cream hover:border-cream/60 hover:text-ink",
  ghost: "text-cream/70 hover:text-cream",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-[0.625rem]",
  md: "px-7 py-3.5 text-[0.6875rem]",
  lg: "px-9 py-5 text-xs",
};

export default function Button({
  children,
  variant = "solid",
  size = "md",
  magnetic = false,
  arrow = false,
  className,
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !magnetic) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });

      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        // Capped displacement keeps it a suggestion, not a toy.
        xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.32);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: ref, dependencies: [magnetic] },
  );

  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {/* Fill wipes up from the base on hover rather than cross-fading. */}
      {variant !== "ghost" && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100",
            variant === "outline" ? "bg-cream" : "bg-ember",
          )}
        />
      )}
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
        >
          →
        </span>
      )}
    </button>
  );
}

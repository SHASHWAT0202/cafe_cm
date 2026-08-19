"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { img, type ImageKey } from "@/lib/images";
import { cn } from "@/lib/utils";

type Props = {
  image: ImageKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** Photograph drifts against the scroll. Keep values small. */
  parallax?: number;
  /** Uncovers the frame on entry. */
  reveal?: boolean;
  quality?: number;
};

/**
 * The single image primitive for the whole site: a clipped frame that
 * uncovers on entry while the photograph inside settles from a slight scale.
 */
export default function ImageReveal({
  image,
  alt,
  className,
  imgClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  parallax = 0,
  reveal = true,
  quality = 82,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = ref.current;
      if (!frame) return;
      const picture = frame.querySelector("img");
      if (!picture) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      if (reveal) {
        gsap
          .timeline({ scrollTrigger: { trigger: frame, start: "top 88%", once: true } })
          .fromTo(
            frame,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.35, ease: "power4.inOut" },
          )
          .fromTo(
            picture,
            { scale: 1.24 },
            { scale: 1, duration: 1.6, ease: "power3.out" },
            0,
          );
      }

      if (parallax !== 0) {
        gsap.fromTo(
          picture,
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      }
    },
    { scope: ref, dependencies: [reveal, parallax] },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-soot", className)}>
      <Image
        src={img(image)}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        placeholder="blur"
        className={cn("object-cover", parallax !== 0 && "scale-[1.18]", imgClassName)}
      />
    </div>
  );
}

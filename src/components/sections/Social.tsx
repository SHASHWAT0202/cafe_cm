"use client";

import Image from "next/image";
import { socialPosts } from "@/data/gallery";
import { restaurant } from "@/data/restaurant";
import { img } from "@/lib/images";
import AnimatedText from "@/components/core/AnimatedText";

/** A stand-in feed. Static images — nothing is fetched from a social API. */
export default function Social() {
  const handle = restaurant.social[0];

  return (
    <section className="relative bg-soot py-[clamp(4rem,10vh,7rem)]">
      <div className="container-edge">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="eyebrow text-cream/40">16</span>
              <span aria-hidden className="h-px w-10 bg-cream/20" />
              <span className="eyebrow text-cream/40">Elsewhere</span>
            </div>
            <AnimatedText
              as="h2"
              className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-light leading-[0.94] tracking-[-0.03em] text-cream"
            >
              Follow the table.
            </AnimatedText>
          </div>

          <a
            href={handle.href}
            className="group inline-flex items-center gap-3 self-start border-b border-cream/25 pb-2 transition-colors duration-500 hover:border-ember sm:self-auto"
          >
            <span className="eyebrow text-cream">{handle.handle}</span>
            <span aria-hidden className="text-cream transition-transform duration-500 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>
      </div>

      <div className="rail-scroll flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-8">
        {socialPosts.map((post) => (
          <figure
            key={post.id}
            className="group relative aspect-square w-[42vw] flex-none snap-center overflow-hidden sm:w-auto"
          >
            <Image
              src={img(post.image)}
              alt={post.caption}
              fill
              sizes="(max-width: 639px) 42vw, (max-width: 1023px) 25vw, 12.5vw"
              quality={70}
              placeholder="blur"
              className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <figcaption className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 to-transparent p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="text-[0.6875rem] leading-snug text-cream">{post.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

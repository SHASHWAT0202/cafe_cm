import { navLinks, openingHours, restaurant } from "@/data/restaurant";

export default function Footer() {
  return (
    <footer className="relative border-t border-cream/10 bg-ink">
      <div className="container-edge py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl tracking-[0.02em] text-cream">
              CLAY <span className="text-ember">&amp;</span> EMBER
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/50">
              {restaurant.tagline} {restaurant.descriptor}.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="eyebrow mb-5 text-cream/35">Explore</p>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-block py-1.5 text-sm text-cream/65 underline-offset-4 transition-colors duration-300 hover:text-cream hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-cream/35">Find us</p>
            <address className="not-italic text-sm leading-relaxed text-cream/65">
              {restaurant.address.line1}
              <br />
              {restaurant.address.line2}
              <br />
              {restaurant.address.district} {restaurant.address.postcode}
            </address>
            <a
              href={restaurant.contact.phoneHref}
              className="mt-3 inline-block py-1.5 text-sm text-cream/65 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              {restaurant.contact.phoneLabel}
            </a>
            <a
              href={restaurant.contact.emailHref}
              className="inline-block break-words py-1.5 text-sm text-cream/65 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              {restaurant.contact.emailLabel}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-cream/35">Hours</p>
            <ul className="space-y-2">
              {openingHours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-sm">
                  <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-cream/40">
                    {h.short}
                  </span>
                  <span className="font-mono text-[0.6875rem] tabular-nums text-cream/65">
                    {h.closed ? "Closed" : `${h.open}—${h.close}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.625rem] leading-relaxed tracking-[0.14em] text-cream/30">
            CLAY &amp; EMBER IS A FICTIONAL RESTAURANT CREATED FOR A DESIGN CONCEPT.
            ALL CONTENT IS DEMONSTRATION MATERIAL.
          </p>
          <div className="flex gap-6">
            {restaurant.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="eyebrow inline-block py-2 text-cream/40 transition-colors duration-300 hover:text-cream"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

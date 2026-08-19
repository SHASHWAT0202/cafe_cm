"use client";

import { partySizes, LARGE_PARTY_THRESHOLD } from "@/data/reservation";
import { restaurant } from "@/data/restaurant";
import { cn } from "@/lib/utils";

type Props = {
  value: number | null;
  onChange: (n: number) => void;
};

export default function GuestSelector({ value, onChange }: Props) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-4">
        {partySizes.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            aria-pressed={value === n}
            className={cn(
              "group relative flex aspect-[4/3] flex-col items-center justify-center gap-1 border transition-all duration-400",
              value === n
                ? "border-ink bg-ink text-paper"
                : "border-ink/15 text-ink hover:border-ink/50",
            )}
          >
            <span className="font-display text-2xl font-light leading-none sm:text-3xl">{n}</span>
            <span
              className={cn(
                "font-mono text-[0.5625rem] uppercase tracking-[0.16em] transition-colors",
                value === n ? "text-paper/50" : "text-ink/35",
              )}
            >
              {n === 1 ? "Guest" : "Guests"}
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={() => onChange(LARGE_PARTY_THRESHOLD + 1)}
        aria-pressed={value === LARGE_PARTY_THRESHOLD + 1}
        className={cn(
          "mt-2 flex w-full items-center justify-between border px-5 py-4 text-left transition-all duration-400",
          value === LARGE_PARTY_THRESHOLD + 1
            ? "border-ink bg-ink text-paper"
            : "border-ink/15 text-ink hover:border-ink/50",
        )}
      >
        <span className="font-display text-lg font-light">Nine or more</span>
        <span
          className={cn(
            "font-mono text-[0.5625rem] uppercase tracking-[0.16em]",
            value === LARGE_PARTY_THRESHOLD + 1 ? "text-paper/60" : "text-ink/40",
          )}
        >
          We&rsquo;ll call you back
        </span>
      </button>

      {value === LARGE_PARTY_THRESHOLD + 1 && (
        <p className="mt-4 border-l-2 border-ember pl-4 text-[0.8125rem] leading-relaxed text-ink/65">
          Parties of nine or more take the back room and are arranged by phone.
          Leave your details and we will ring you — or call{" "}
          <a href={restaurant.contact.phoneHref} className="text-ember underline underline-offset-4">
            {restaurant.contact.phoneLabel}
          </a>
          .
        </p>
      )}
    </div>
  );
}

"use client";

import { getSlots, sittings } from "@/data/reservation";
import { cn } from "@/lib/utils";

type Props = {
  date: Date;
  guests: number;
  value: string | null;
  onChange: (t: string) => void;
};

export default function TimeSlots({ date, guests, value, onChange }: Props) {
  const slots = getSlots(date, guests);
  const everythingGone = sittings.every((s) =>
    slots[s.id].every((slot) => slot.status === "unavailable"),
  );

  return (
    <div className="space-y-9">
      {sittings.map((sitting) => {
        const list = slots[sitting.id];
        const allGone = list.every((s) => s.status === "unavailable");

        return (
          <fieldset key={sitting.id}>
            <legend className="mb-4 flex w-full items-baseline justify-between gap-4">
              <span className="eyebrow text-ink/70">{sitting.label}</span>
              <span className="font-mono text-[0.625rem] tracking-[0.16em] text-ink/30">
                {allGone ? "Kitchen closed" : sitting.hint}
              </span>
            </legend>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {list.map((slot) => {
                const unavailable = slot.status === "unavailable";
                const last = slot.status === "last-table";
                const selected = value === slot.time;

                return (
                  <button
                    key={slot.time}
                    disabled={unavailable}
                    onClick={() => onChange(slot.time)}
                    aria-pressed={selected}
                    aria-label={`${slot.time}${last ? " — last table" : ""}${
                      unavailable ? " — unavailable" : ""
                    }`}
                    className={cn(
                      "relative border py-3.5 font-mono text-xs tabular-nums tracking-[0.08em] transition-all duration-400",
                      unavailable &&
                        "cursor-not-allowed border-ink/8 text-ink/20 line-through decoration-ink/20",
                      !unavailable && !selected && "border-ink/15 text-ink hover:border-ink/50",
                      selected && "border-ink bg-ink text-paper",
                    )}
                  >
                    {slot.time}
                    {last && !selected && (
                      <span
                        aria-hidden
                        className="absolute -top-px right-1.5 font-mono text-[0.5rem] tracking-normal text-ember"
                      >
                        •
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}

      <p className="font-mono text-[0.625rem] leading-relaxed tracking-[0.14em] text-ink/35">
        <span className="text-ember">•</span> LAST TABLE AT THAT TIME · TABLES ARE HELD
        FOR 15 MINUTES
      </p>

      {everythingGone && (
        <p className="border-l-2 border-ember pl-4 text-[0.8125rem] leading-relaxed text-ink/65">
          Nothing left on that date for {guests} {guests === 1 ? "guest" : "guests"}. Try
          another day — or ring us and we will find something.
        </p>
      )}
    </div>
  );
}

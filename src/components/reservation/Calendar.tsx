"use client";

import { useMemo, useRef, useState } from "react";
import { dateKey, isSameDay, monthName } from "@/lib/utils";
import { openingHours } from "@/data/restaurant";
import { cn } from "@/lib/utils";

const WEEKDAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];
const MAX_DAYS_AHEAD = 90;

type Props = {
  value: Date | null;
  onChange: (d: Date) => void;
};

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Monday-first offset for a month's first cell. */
function leadingBlanks(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  return (first + 6) % 7;
}

export default function Calendar({ value, onChange }: Props) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const limit = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + MAX_DAYS_AHEAD);
    return d;
  }, [today]);

  const [cursor, setCursor] = useState(() => ({
    year: (value ?? today).getFullYear(),
    month: (value ?? today).getMonth(),
  }));

  const gridRef = useRef<HTMLDivElement>(null);

  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
  const blanks = leadingBlanks(cursor.year, cursor.month);

  const canGoBack =
    new Date(cursor.year, cursor.month, 1) > new Date(today.getFullYear(), today.getMonth(), 1);
  const canGoForward =
    new Date(cursor.year, cursor.month + 1, 1) <= new Date(limit.getFullYear(), limit.getMonth(), 1);

  const shift = (delta: number) =>
    setCursor((c) => {
      const d = new Date(c.year, c.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });

  const isDisabled = (d: Date) => d < today || d > limit;

  /** Arrow-key movement across the grid, the way a date picker should behave. */
  const onKeyDown = (e: React.KeyboardEvent, day: number) => {
    const map: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    const delta = map[e.key];
    if (!delta) return;
    e.preventDefault();

    const target = new Date(cursor.year, cursor.month, day + delta);
    if (isDisabled(target)) return;

    if (target.getMonth() !== cursor.month) {
      setCursor({ year: target.getFullYear(), month: target.getMonth() });
    }
    // Focus after the grid has re-rendered for the new month.
    window.requestAnimationFrame(() => {
      gridRef.current
        ?.querySelector<HTMLButtonElement>(`[data-day="${dateKey(target)}"]`)
        ?.focus();
    });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="font-display text-2xl font-light text-ink">
          {monthName(new Date(cursor.year, cursor.month, 1))}{" "}
          <span className="text-ink/40">{cursor.year}</span>
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => shift(-1)}
            disabled={!canGoBack}
            aria-label="Previous month"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-ink/50 disabled:opacity-25 disabled:hover:border-ink/15"
          >
            <span aria-hidden>←</span>
          </button>
          <button
            onClick={() => shift(1)}
            disabled={!canGoForward}
            aria-label="Next month"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-ink/50 disabled:opacity-25 disabled:hover:border-ink/15"
          >
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1">
        {WEEKDAY_LABELS.map((w, i) => (
          <span
            key={`${w}${i}`}
            aria-hidden
            className="py-2 text-center font-mono text-[0.625rem] tracking-[0.16em] text-ink/35"
          >
            {w}
          </span>
        ))}
      </div>

      <div ref={gridRef} role="grid" aria-label="Choose a date" className="grid grid-cols-7 gap-1">
        {Array.from({ length: blanks }).map((_, i) => (
          <span key={`blank-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const date = new Date(cursor.year, cursor.month, day);
          const disabled = isDisabled(date);
          const selected = value ? isSameDay(date, value) : false;
          const isToday = isSameDay(date, today);
          const hours = openingHours.find((h) => h.index === date.getDay());

          return (
            <button
              key={day}
              data-day={dateKey(date)}
              role="gridcell"
              disabled={disabled}
              aria-selected={selected}
              aria-label={`${day} ${monthName(date)}${hours?.note ? ` — ${hours.note}` : ""}`}
              onClick={() => onChange(date)}
              onKeyDown={(e) => onKeyDown(e, day)}
              className={cn(
                "relative aspect-square rounded-full font-mono text-xs tabular-nums transition-all duration-300",
                disabled && "cursor-not-allowed text-ink/20",
                !disabled && !selected && "text-ink/70 hover:bg-ink/8 hover:text-ink",
                selected && "bg-ink text-paper",
              )}
            >
              {day}
              {isToday && !selected && (
                <span
                  aria-hidden
                  className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ember"
                />
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-5 font-mono text-[0.625rem] leading-relaxed tracking-[0.14em] text-ink/35">
        MONDAYS ARE COUNTER ONLY · SUNDAY IS ONE LONG LUNCH
      </p>
    </div>
  );
}

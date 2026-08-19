import { dateKey, hashUnit } from "@/lib/utils";
import { openingHours } from "./restaurant";

export type SlotStatus = "available" | "last-table" | "unavailable";

export type TimeSlot = {
  time: string;
  status: SlotStatus;
};

export type Sitting = {
  id: "lunch" | "dinner";
  label: string;
  hint: string;
  times: string[];
};

export const sittings: Sitting[] = [
  {
    id: "lunch",
    label: "Lunch",
    hint: "Kitchen from 12",
    times: ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"],
  },
  {
    id: "dinner",
    label: "Dinner",
    hint: "Two seatings, fire menu",
    times: ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
  },
];

export const partySizes = [1, 2, 3, 4, 5, 6, 7, 8] as const;
export const LARGE_PARTY_THRESHOLD = 8;

export const occasions = [
  "No occasion",
  "Birthday",
  "Anniversary",
  "Celebration",
  "Business",
] as const;

/**
 * Mock availability.
 *
 * Deterministic from the date, time and party size so a given table always
 * looks the same on re-render — this is demonstration data, not a live
 * booking system, and no reservation is actually held anywhere.
 */
export function getSlots(date: Date, guests: number): Record<Sitting["id"], TimeSlot[]> {
  const day = openingHours.find((h) => h.index === date.getDay());
  const key = dateKey(date);

  const build = (sitting: Sitting): TimeSlot[] =>
    sitting.times.map((time) => {
      // The room genuinely closes early on some days — reflect that first.
      const counterOnly = day?.note?.includes("Coffee") && sitting.id === "dinner";
      const sundayEvening = date.getDay() === 0 && sitting.id === "dinner";

      if (counterOnly || sundayEvening) {
        return { time, status: "unavailable" as const };
      }

      const n = hashUnit(`${key}|${time}|${guests}`);
      // Larger parties are harder to seat — and prime time is tighter.
      const prime = time === "13:00" || time === "19:30" || time === "20:00";
      const pressure = (guests >= 5 ? 0.3 : 0.12) + (prime ? 0.22 : 0);

      if (n < pressure) return { time, status: "unavailable" as const };
      if (n < pressure + 0.14) return { time, status: "last-table" as const };
      return { time, status: "available" as const };
    });

  return {
    lunch: build(sittings[0]),
    dinner: build(sittings[1]),
  };
}

/** Reference used on the confirmation screen. Demo only. */
export function mockReference(date: Date, time: string): string {
  const n = Math.floor(hashUnit(`${dateKey(date)}|${time}|ref`) * 9000) + 1000;
  return `CE-${n}`;
}

import type { ImageKey } from "@/lib/images";

export type Daypart = {
  index: string;
  time: string;
  title: string;
  kicker: string;
  body: string;
  image: ImageKey;
};

/** The room told as a single day — the spine of the scroll experience. */
export const dayparts: Daypart[] = [
  {
    index: "01",
    time: "08:00",
    title: "MORNING",
    kicker: "The ovens have been on since five",
    body: "Laminated pastry, the first loaves out of the deck oven, and a room that still smells of last night's fire.",
    image: "exp-morning",
  },
  {
    index: "02",
    time: "10:30",
    title: "COFFEE",
    kicker: "Slow bar, no rush",
    body: "Single origin poured by hand at the window counter. Stay an hour. Nobody will move you along.",
    image: "exp-coffee",
  },
  {
    index: "03",
    time: "13:00",
    title: "LUNCH",
    kicker: "Written that morning",
    body: "Whatever the growers sent, cooked simply over embers and shared down the length of the long table.",
    image: "exp-lunch",
  },
  {
    index: "04",
    time: "17:30",
    title: "SUNSET",
    kicker: "The hour the light turns",
    body: "Low sun through the west windows, amber in the glass, and the kitchen quietly changing gear.",
    image: "exp-sunset",
  },
  {
    index: "05",
    time: "19:00",
    title: "DINNER",
    kicker: "Fire, and everything it touches",
    body: "A shorter menu, a darker room, and the hearth doing the work it was built for.",
    image: "exp-dinner",
  },
];

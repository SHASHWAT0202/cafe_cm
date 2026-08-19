import type { ImageKey } from "@/lib/images";

export type KitchenFrame = {
  id: string;
  time: string;
  image: ImageKey;
  caption: string;
  detail: string;
};

/** Behind the pass, told as a shift rather than a gallery. */
export const kitchenFrames: KitchenFrame[] = [
  {
    id: "k1",
    time: "04:10",
    image: "craft-dough",
    caption: "The levain is fed",
    detail: "Marek is in before the street lights go off. The deck oven takes two hours to come up.",
  },
  {
    id: "k2",
    time: "07:00",
    image: "exp-morning",
    caption: "First trays out",
    detail: "Laminated dough that was rolled and rested yesterday goes in cold and comes out shattering.",
  },
  {
    id: "k3",
    time: "10:15",
    image: "craft-hands",
    caption: "Prep, in silence",
    detail: "Everything for lunch is cut in the two hours before the room fills. It is the quietest part of the day.",
  },
  {
    id: "k4",
    time: "12:30",
    image: "craft-bakery",
    caption: "The counter fills",
    detail: "Whatever has not sold by three becomes tomorrow's ember toast. Nothing is thrown away.",
  },
  {
    id: "k5",
    time: "19:40",
    image: "kitchen-pass",
    caption: "Second seating",
    detail: "Four on the line, one on the fire. Hana calls the pass and plates every dish that leaves it.",
  },
];

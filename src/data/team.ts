import type { ImageKey } from "@/lib/images";

export type Person = {
  id: string;
  name: string;
  role: string;
  since: string;
  image: ImageKey;
  philosophy: string;
  story: string[];
  signature: string;
};

export const people: Person[] = [
  {
    id: "p1",
    name: "Hana Mori",
    role: "Chef & Co-founder",
    since: "Since 2016",
    image: "people-chef",
    philosophy: "Cook one thing properly. Then stop.",
    story: [
      "Hana spent eleven years in kitchens that plated with tweezers before deciding she wanted to cook with her hands again.",
      "She found the old pottery works in the winter of 2015 — no gas line, one enormous chimney, and a kiln floor that had been holding heat for a century. She kept the chimney.",
      "Everything on the menu passes over fire at some point. That constraint, she says, is the whole idea.",
    ],
    signature: "Hana",
  },
  {
    id: "p2",
    name: "Idris Vale",
    role: "Head of Coffee & Co-founder",
    since: "Since 2016",
    image: "people-founder",
    philosophy: "A good cup is mostly patience and clean water.",
    story: [
      "Idris built the slow bar himself out of the kiln's old loading bench, angled so you can watch the pour rather than the barista's back.",
      "He changes the single origin every ten days and refuses to write tasting notes on a board — he would rather you asked.",
    ],
    signature: "Idris",
  },
  {
    id: "p3",
    name: "Marek Sol",
    role: "Head Baker",
    since: "Since 2018",
    image: "people-baker",
    philosophy: "The oven is on before anyone else is awake.",
    story: [
      "Marek starts at four. By the time the doors open the deck oven has already done its best work.",
      "He keeps a levain that came with him from his last kitchen and has been fed every day since.",
    ],
    signature: "Marek",
  },
];

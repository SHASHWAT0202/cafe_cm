import type { ImageKey } from "@/lib/images";

export type CoffeeMethod = {
  id: string;
  index: string;
  name: string;
  method: string;
  origin: string;
  roast: string;
  notes: string[];
  time: string;
  body: string;
  image: ImageKey;
};

/**
 * Demonstration content. Origins, roast levels and tasting notes below are
 * written for a fictional coffee programme, not sourced from a real roaster.
 */
export const coffeeMethods: CoffeeMethod[] = [
  {
    id: "cm1",
    index: "01",
    name: "Espresso",
    method: "18g in, 38g out",
    origin: "House blend — Brazil & Ethiopia",
    roast: "Medium",
    notes: ["Cocoa", "Dried fig", "Brown sugar"],
    time: "27 sec",
    body: "The blend the room is built on. Thick, sweet, and forgiving with milk.",
    image: "coffee-espresso",
  },
  {
    id: "cm2",
    index: "02",
    name: "Pour Over",
    method: "V60, 15g / 250ml",
    origin: "Rotating single origin",
    roast: "Light",
    notes: ["Jasmine", "White peach", "Bergamot"],
    time: "3 min",
    body: "Brewed one cup at a time at the slow bar. Ask what is on today.",
    image: "exp-coffee",
  },
  {
    id: "cm3",
    index: "03",
    name: "Cold Brew",
    method: "Steeped 16 hours",
    origin: "Colombia, Huila",
    roast: "Medium-dark",
    notes: ["Molasses", "Cacao nib", "Orange peel"],
    time: "16 hr",
    body: "Started the night before, poured over one clear block cut that morning.",
    image: "coffee-cold",
  },
  {
    id: "cm4",
    index: "04",
    name: "Cappuccino",
    method: "Double, 150ml",
    origin: "House blend",
    roast: "Medium",
    notes: ["Milk chocolate", "Toasted hazelnut"],
    time: "90 sec",
    body: "Steamed to 62°C, poured close, finished with a single fold.",
    image: "coffee-cappuccino",
  },
  {
    id: "cm5",
    index: "05",
    name: "Ember Mocha",
    method: "Signature",
    origin: "House blend & 72% dark",
    roast: "Dark",
    notes: ["Smoked salt", "Bitter chocolate", "Cream"],
    time: "2 min",
    body: "Our one indulgence. Ristretto, dark chocolate, a pinch of salt from the fire.",
    image: "coffee-signature",
  },
];

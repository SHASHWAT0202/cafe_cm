import type { ImageKey } from "@/lib/images";

export type SignatureDish = {
  id: string;
  index: string;
  name: string;
  course: string;
  ingredients: string[];
  description: string;
  price: number;
  image: ImageKey;
};

/** The cinematic showcase — six plates, one at a time, full bleed. */
export const signatureDishes: SignatureDish[] = [
  {
    id: "sd1",
    index: "01",
    name: "Coal-Roasted Sea Trout",
    course: "From the fire",
    ingredients: ["Sea trout", "Fennel", "Brown shrimp butter", "Charred lemon"],
    description:
      "Laid straight onto the bars while the coals are still white. Four minutes, one turn, and nothing else asked of it.",
    price: 27,
    image: "dish-salmon",
  },
  {
    id: "sd2",
    index: "02",
    name: "Hearth Sirloin, Bone Marrow",
    course: "From the fire",
    ingredients: ["35-day sirloin", "Bone marrow", "Watercress", "Burnt onion"],
    description:
      "Aged five weeks on the bone, rested twice as long as it cooks, carved at the pass and finished with marrow butter.",
    price: 34,
    image: "dish-beef",
  },
  {
    id: "sd3",
    index: "03",
    name: "Burnt Leeks, Hazelnut",
    course: "Small plate",
    ingredients: ["Ash-roasted leek", "Brown butter", "Hazelnut", "Aged vinegar"],
    description:
      "Buried whole in the embers until the outer leaves are carbon. What survives inside is sweet, silken, almost custard.",
    price: 10,
    image: "dish-greens",
  },
  {
    id: "sd4",
    index: "04",
    name: "Buckwheat Pancakes",
    course: "Morning",
    ingredients: ["Buckwheat", "Whipped honey butter", "Poached quince", "Toasted oat"],
    description:
      "A batter started the night before, left to sour slowly, cooked in cast iron until the edges lace and crisp.",
    price: 12,
    image: "dish-pancake",
  },
  {
    id: "sd5",
    index: "05",
    name: "Raspberry & Brown Butter Cake",
    course: "Sweet",
    ingredients: ["Brown butter", "Raspberry", "Crème fraîche", "Vanilla"],
    description:
      "Butter cooked until it smells of hazelnut, folded through a loose sponge, served warm enough to slump on the plate.",
    price: 9,
    image: "dish-dessert",
  },
  {
    id: "sd6",
    index: "06",
    name: "Smoked Old Fashioned",
    course: "After dark",
    ingredients: ["Rye whiskey", "Burnt sugar", "Oak smoke", "Orange oil"],
    description:
      "Stirred over a single block, trapped under glass with oak smoke, and opened in front of you at the table.",
    price: 13,
    image: "menu-cocktail",
  },
];

export type Hotspot = {
  id: string;
  /** Percentage position over the plate photograph. */
  x: number;
  y: number;
  label: string;
  detail: string;
};

/**
 * The explorable plate. Positions are tuned to the photograph in
 * `signature-plate.jpg` — an overhead shot with the toast slightly right of centre.
 */
export const signaturePlate = {
  name: "Ember Toast",
  course: "The plate everything started with",
  image: "signature-plate" as ImageKey,
  intro:
    "One slice of bread, a fire, and the discipline to stop there. Explore what is actually on it.",
  hotspots: [
    {
      id: "h1",
      x: 47,
      y: 58,
      label: "Day-old sourdough",
      detail: "A four-day levain, baked dark, then held a day so it toasts rather than burns.",
    },
    {
      id: "h2",
      x: 62,
      y: 40,
      label: "Soft-set egg",
      detail: "Six minutes and thirty seconds, peeled warm, split at the pass so the yolk runs on arrival.",
    },
    {
      id: "h3",
      x: 34,
      y: 44,
      label: "Cultured butter",
      detail: "Cream soured in-house for 24 hours, churned Thursday, salted with coarse flake.",
    },
    {
      id: "h4",
      x: 55,
      y: 72,
      label: "Bitter leaves",
      detail: "Whatever is sharpest that week — dressed only in the oil the bread was brushed with.",
    },
    {
      id: "h5",
      x: 75,
      y: 63,
      label: "Smoked oil",
      detail: "Rapeseed oil left in the cold end of the chimney for a week. It does the work of a sauce.",
    },
  ] satisfies Hotspot[],
};

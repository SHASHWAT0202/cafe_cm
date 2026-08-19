import type { ImageKey } from "@/lib/images";

export type Dietary = "VE" | "V" | "GF" | "N";

export const dietaryLabels: Record<Dietary, string> = {
  VE: "Vegan",
  V: "Vegetarian",
  GF: "Gluten free",
  N: "Contains nuts",
};

export type MenuCategory =
  | "breakfast"
  | "coffee"
  | "small-plates"
  | "mains"
  | "desserts"
  | "drinks";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  dietary?: Dietary[];
  image: ImageKey;
  /** Marks the handful of dishes the room is actually known for. */
  signature?: boolean;
};

export const menuCategories: { id: MenuCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "breakfast", label: "Breakfast" },
  { id: "coffee", label: "Coffee" },
  { id: "small-plates", label: "Small Plates" },
  { id: "mains", label: "Mains" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" },
];

export const menuItems: MenuItem[] = [
  // ---- Breakfast --------------------------------------------------------
  {
    id: "b1",
    name: "Ember Toast",
    description: "Day-old sourdough over the coals, cultured butter, sea salt",
    price: 6,
    category: "breakfast",
    dietary: ["V"],
    image: "menu-toast",
    signature: true,
  },
  {
    id: "b2",
    name: "Baked Eggs, Slow Peppers",
    description: "Two eggs, confit peppers, smoked oil, herb salad, flatbread",
    price: 13,
    category: "breakfast",
    dietary: ["V"],
    image: "exp-lunch",
  },
  {
    id: "b3",
    name: "Buckwheat Pancakes",
    description: "Whipped honey butter, poached quince, toasted oats",
    price: 12,
    category: "breakfast",
    dietary: ["V"],
    image: "dish-pancake",
    signature: true,
  },
  {
    id: "b4",
    name: "The Long Breakfast",
    description: "Everything from the counter, brought until you say stop",
    price: 24,
    category: "breakfast",
    image: "menu-brunch",
  },
  {
    id: "b5",
    name: "Morning Pastry",
    description: "Croissant, cardamom bun, or whatever came out at seven",
    price: 4,
    category: "breakfast",
    dietary: ["V"],
    image: "exp-morning",
  },

  // ---- Coffee -----------------------------------------------------------
  {
    id: "c1",
    name: "Espresso",
    description: "Our house blend — cocoa, dried fig, a long finish",
    price: 3,
    category: "coffee",
    dietary: ["VE"],
    image: "coffee-espresso",
  },
  {
    id: "c2",
    name: "Cortado",
    description: "Equal parts, served in glass",
    price: 3.6,
    category: "coffee",
    dietary: ["V"],
    image: "coffee-cappuccino",
  },
  {
    id: "c3",
    name: "Filter, Pour Over",
    description: "Rotating single origin, brewed to order at the slow bar",
    price: 4.5,
    category: "coffee",
    dietary: ["VE"],
    image: "exp-coffee",
    signature: true,
  },
  {
    id: "c4",
    name: "Cold Brew, Sixteen Hours",
    description: "Steeped overnight, poured over a single clear block",
    price: 4.8,
    category: "coffee",
    dietary: ["VE"],
    image: "coffee-cold",
  },
  {
    id: "c5",
    name: "Ember Mocha",
    description: "Dark chocolate, smoked salt, double ristretto",
    price: 5.2,
    category: "coffee",
    dietary: ["V"],
    image: "coffee-signature",
  },

  // ---- Small plates -----------------------------------------------------
  {
    id: "s1",
    name: "Charred Bread & Whipped Cod Roe",
    description: "Hearth bread, smoked roe, lemon, chive oil",
    price: 9,
    category: "small-plates",
    image: "craft-bread",
    signature: true,
  },
  {
    id: "s2",
    name: "Burnt Leeks, Hazelnut",
    description: "Ash-roasted leeks, brown butter, toasted hazelnut",
    price: 10,
    category: "small-plates",
    dietary: ["V", "N"],
    image: "dish-greens",
  },
  {
    id: "s3",
    name: "The Board",
    description: "Cured meats, two cheeses, pickles, honeycomb",
    price: 18,
    category: "small-plates",
    image: "menu-board",
  },
  {
    id: "s4",
    name: "Autumn Squash, Sage",
    description: "Coal-baked squash, sage crumb, aged sheep's cheese",
    price: 11,
    category: "small-plates",
    dietary: ["V", "GF"],
    image: "menu-soup",
  },
  {
    id: "s5",
    name: "Green Plate",
    description: "Whatever is best that week, dressed with smoked oil",
    price: 9,
    category: "small-plates",
    dietary: ["VE", "GF"],
    image: "menu-green",
  },

  // ---- Mains ------------------------------------------------------------
  {
    id: "m1",
    name: "Hearth Sirloin, Bone Marrow",
    description: "Thirty-five days aged, embers, marrow butter, watercress",
    price: 34,
    category: "mains",
    dietary: ["GF"],
    image: "dish-beef",
    signature: true,
  },
  {
    id: "m2",
    name: "Coal-Roasted Sea Trout",
    description: "Fennel, brown shrimp butter, charred lemon",
    price: 27,
    category: "mains",
    dietary: ["GF"],
    image: "dish-salmon",
    signature: true,
  },
  {
    id: "m3",
    name: "Hand-Rolled Pici",
    description: "Slow tomato, aged pecorino, basil from the roof",
    price: 19,
    category: "mains",
    dietary: ["V"],
    image: "menu-pasta",
  },
  {
    id: "m4",
    name: "Fire-Baked Celeriac",
    description: "Whole celeriac in the embers, walnut, salted apple",
    price: 21,
    category: "mains",
    dietary: ["VE", "N"],
    image: "menu-plated",
  },
  {
    id: "m5",
    name: "Pork, Quince, Mustard",
    description: "Rare-breed loin, roast quince, grain mustard jus",
    price: 26,
    category: "mains",
    dietary: ["GF"],
    image: "menu-steak",
  },

  // ---- Desserts ---------------------------------------------------------
  {
    id: "d1",
    name: "Burnt Honey Custard",
    description: "Set cream, burnt honey, sea salt",
    price: 8,
    category: "desserts",
    dietary: ["V", "GF"],
    image: "coffee-signature",
    signature: true,
  },
  {
    id: "d2",
    name: "Raspberry & Brown Butter Cake",
    description: "Warm from the oven, crème fraîche",
    price: 9,
    category: "desserts",
    dietary: ["V"],
    image: "dish-dessert",
  },
  {
    id: "d3",
    name: "Chocolate, Olive Oil, Salt",
    description: "Dark ganache, new-season oil, flaked salt",
    price: 9,
    category: "desserts",
    dietary: ["V", "GF"],
    image: "menu-plated",
  },
  {
    id: "d4",
    name: "Cheese, Three Ways",
    description: "From the counter, with oat crackers and honeycomb",
    price: 12,
    category: "desserts",
    dietary: ["V"],
    image: "menu-board",
  },

  // ---- Drinks -----------------------------------------------------------
  {
    id: "k1",
    name: "Smoked Old Fashioned",
    description: "Rye, burnt sugar, oak smoke under glass",
    price: 13,
    category: "drinks",
    image: "menu-cocktail",
    signature: true,
  },
  {
    id: "k2",
    name: "Kiln Spritz",
    description: "Bitter aperitivo, blood orange, dry sparkling",
    price: 11,
    category: "drinks",
    dietary: ["VE"],
    image: "exp-sunset",
  },
  {
    id: "k3",
    name: "Skin-Contact White",
    description: "Low intervention, by the glass — ask the pass",
    price: 9,
    category: "drinks",
    dietary: ["VE"],
    image: "menu-wine",
  },
  {
    id: "k4",
    name: "House Red, Carafe",
    description: "Whatever we are drinking that month, 500ml",
    price: 22,
    category: "drinks",
    dietary: ["VE"],
    image: "menu-wine",
  },
  {
    id: "k5",
    name: "Seeded Lemonade",
    description: "Pressed lemon, toasted coriander seed, soda",
    price: 5,
    category: "drinks",
    dietary: ["VE", "GF"],
    image: "menu-green",
  },
];

import type { ImageKey } from "@/lib/images";

export type GalleryShot = {
  id: string;
  image: ImageKey;
  caption: string;
  meta: string;
  /** Drives the editorial masonry rhythm rather than a uniform grid. */
  span: "tall" | "wide" | "square" | "portrait";
};

export const gallery: GalleryShot[] = [
  { id: "g1", image: "hero-room", caption: "The long bar, 19:40", meta: "The room", span: "portrait" },
  { id: "g2", image: "dish-pancake", caption: "Buckwheat, honey butter", meta: "Morning", span: "square" },
  { id: "g3", image: "kitchen-pass", caption: "Service, second seating", meta: "The pass", span: "wide" },
  { id: "g4", image: "craft-dough", caption: "Marek's four a.m.", meta: "Bakery", span: "portrait" },
  { id: "g5", image: "menu-toast", caption: "Ember toast", meta: "Counter", span: "square" },
  { id: "g6", image: "exp-coffee", caption: "Slow bar, single pour", meta: "Coffee", span: "tall" },
  { id: "g7", image: "space-hall", caption: "Before doors", meta: "The room", span: "wide" },
  { id: "g8", image: "dish-dessert", caption: "Brown butter, raspberry", meta: "Sweet", span: "square" },
  { id: "g9", image: "menu-wine", caption: "Skin contact, by the glass", meta: "Cellar", span: "portrait" },
  { id: "g10", image: "craft-bread", caption: "Four-day levain", meta: "Bakery", span: "square" },
  { id: "g11", image: "space-bar", caption: "Back bar, closing", meta: "The room", span: "wide" },
  { id: "g12", image: "dish-beef", caption: "Sirloin, carved at the pass", meta: "Fire", span: "tall" },
  { id: "g13", image: "people-chef", caption: "Hana, between services", meta: "People", span: "portrait" },
  { id: "g14", image: "exterior-street", caption: "Kiln Lane, Tuesday", meta: "Outside", span: "square" },
  { id: "g15", image: "menu-cocktail", caption: "Oak smoke, under glass", meta: "After dark", span: "square" },
  { id: "g16", image: "craft-hands", caption: "Prep, 10:15", meta: "Kitchen", span: "wide" },
];

/** The social wall — a stand-in for a real feed, no API involved. */
export const socialPosts: { id: string; image: ImageKey; caption: string }[] = [
  { id: "s1", image: "exp-morning", caption: "First tray out. 07:02." },
  { id: "s2", image: "coffee-cold", caption: "Sixteen hours, one block." },
  { id: "s3", image: "dish-dessert", caption: "Warm cake weather." },
  { id: "s4", image: "exp-lunch", caption: "Long table, long lunch." },
  { id: "s5", image: "signature-plate", caption: "It is only toast. It is not only toast." },
  { id: "s6", image: "menu-cocktail", caption: "Under glass." },
  { id: "s7", image: "craft-bread", caption: "Fed every day since 2016." },
  { id: "s8", image: "dish-greens", caption: "Buried in the embers." },
];

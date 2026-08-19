/**
 * Single source of truth for brand + venue facts.
 * Everything here is fictional demonstration content for a design showcase.
 */

export const restaurant = {
  name: "CLAY & EMBER",
  nameParts: ["CLAY", "&", "EMBER"] as const,
  shortName: "Clay & Ember",
  tagline: "A wood-fired kitchen and coffee room.",
  descriptor: "Est. 2016 — The Old Pottery",
  currency: "£",

  /** Used for the hero's three-word atmosphere stack. */
  pillars: ["DINING", "COFFEE", "CONVERSATION"] as const,

  address: {
    line1: "14 Kiln Lane",
    line2: "The Old Pottery",
    district: "Arden Quarter",
    postcode: "AR2 6QN",
  },

  contact: {
    phoneLabel: "+44 20 7946 0318",
    phoneHref: "tel:+442079460318",
    emailLabel: "table@clayandember.com",
    emailHref: "mailto:table@clayandember.com",
  },

  social: [
    { label: "Instagram", handle: "@clayandember", href: "#" },
    { label: "Journal", handle: "Notes from the pass", href: "#" },
  ],

  /** Stylised map coordinates — decorative, not a real location. */
  coordinates: { lat: "51.5287°N", lng: "0.1041°W" },
} as const;

export type OpeningHour = {
  day: string;
  short: string;
  /** index matching Date.getDay() */
  index: number;
  open: string;
  close: string;
  note?: string;
  closed?: boolean;
};

export const openingHours: OpeningHour[] = [
  { day: "Monday", short: "MON", index: 1, open: "08:00", close: "16:00", note: "Coffee & counter only" },
  { day: "Tuesday", short: "TUE", index: 2, open: "08:00", close: "23:00" },
  { day: "Wednesday", short: "WED", index: 3, open: "08:00", close: "23:00" },
  { day: "Thursday", short: "THU", index: 4, open: "08:00", close: "23:00" },
  { day: "Friday", short: "FRI", index: 5, open: "08:00", close: "00:00", note: "Late pass until midnight" },
  { day: "Saturday", short: "SAT", index: 6, open: "09:00", close: "00:00" },
  { day: "Sunday", short: "SUN", index: 0, open: "09:00", close: "17:00", note: "Long lunch, one sitting" },
];

export const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Our Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

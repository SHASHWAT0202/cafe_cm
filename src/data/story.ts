import type { ImageKey } from "@/lib/images";

export type StoryFragment =
  | { kind: "line"; text: string; emphasis?: boolean }
  | { kind: "image"; image: ImageKey; caption: string; align: "left" | "right" | "full" }
  | { kind: "detail"; label: string; value: string };

/** The brand story, broken into fragments the scroll assembles one at a time. */
export const storyFragments: StoryFragment[] = [
  { kind: "line", text: "It started with a chimney nobody wanted.", emphasis: true },
  {
    kind: "image",
    image: "space-window",
    caption: "The pottery works, before anything was moved",
    align: "right",
  },
  {
    kind: "line",
    text: "A pottery in the Arden Quarter had been cold for thirty years. The roof leaked. The floor was clay dust an inch deep.",
  },
  { kind: "detail", label: "Winter", value: "2015" },
  {
    kind: "line",
    text: "But the kiln chimney was four storeys of brick built to hold heat — and Hana had spent a decade cooking on gas she never liked.",
  },
  {
    kind: "image",
    image: "craft-dough",
    caption: "The first levain, fed daily since",
    align: "left",
  },
  {
    kind: "line",
    text: "We opened with nine tables, one fire, and a menu written each morning on the back of a delivery note.",
  },
  { kind: "detail", label: "Opened", value: "March 2016" },
  {
    kind: "image",
    image: "space-cafe",
    caption: "Nine tables became twenty-two",
    align: "full",
  },
  {
    kind: "line",
    text: "Almost nothing about that has changed.",
    emphasis: true,
  },
];

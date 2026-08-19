export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  meta: string;
};

/** Static demonstration reviews written for this fictional venue. */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "We came for coffee at eleven and were still there at four. Nobody hurried us, nobody cleared the table twice. That almost never happens any more.",
    name: "Amara O.",
    meta: "Sunday lunch — table 9",
  },
  {
    id: "t2",
    quote:
      "The sirloin arrives smelling of woodsmoke before you see it. I have thought about it roughly once a week since.",
    name: "Tomas R.",
    meta: "Dinner, second seating",
  },
  {
    id: "t3",
    quote:
      "It is the only place I know where the room is as considered as the plate. The light at six is worth the booking on its own.",
    name: "Priya N.",
    meta: "Regular since 2019",
  },
  {
    id: "t4",
    quote:
      "I asked what was on the pour over and got a five minute answer. I have never enjoyed being late for something more.",
    name: "Ellis W.",
    meta: "Weekday morning, slow bar",
  },
];

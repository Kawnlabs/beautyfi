/** Everything Shellie might ask you to change lives here. */
export const site = {
  name: "Beautyfi",
  shortName: "Beautyfi",
  tagline: "Beauty salon · Cheltenham",
  address: { line1: "Unit 1 Berkeley Mews", line2: "Cheltenham GL50 1DY" },
  postcode: "GL50 1DY",
  phone: {
    display: "07791 689108",
    href: "tel:07791689108",
    whatsapp: "447791689108",
  },
  rating: { score: 4.8, count: 25 },
  calLink: "beautyfi/consultation",
  summaryHours: "Mon–Fri 9am–5pm · Sat 9am–3pm · Sun Closed",
  hours: [
    { day: "Monday", time: "9am – 5pm" },
    { day: "Tuesday", time: "9am – 5pm" },
    { day: "Wednesday", time: "9am – 5pm" },
    { day: "Thursday", time: "9am – 5pm" },
    { day: "Friday", time: "9am – 5pm" },
    { day: "Saturday", time: "9am – 3pm" },
    { day: "Sunday", time: "Closed" },
  ],
  mapQuery: "Unit+1+Berkeley+Mews,+Cheltenham+GL50+1DY",
} as const;

export const reviews = [
  {
    initial: "S",
    name: "Shellie's guest",
    meta: "Google review",
    quote:
      "Wonderful experience having my nails and eyebrows done. Shellie is such a dedicated clinician. It's all about the service — well worth a stop in.",
    reply: "Thank you — it means the world to know you enjoyed my little salon.",
  },
  {
    initial: "K",
    name: "Kay W",
    meta: "Local Guide · 23 reviews",
    quote:
      "Super professional — she's just fixed my nails and toes with great skill. Good ethics, good care.",
    reply: "Lovely to meet you, Kay — see you next time.",
  },
  {
    initial: "C",
    name: "Carla Godson",
    meta: "5 reviews",
    quote:
      "Shellie did my lash lift and it was the best ever. Such a perfectionist, and the best attention to detail I've experienced.",
    reply: "That's so lovely to hear. A pleasure, Carla.",
  },
] as const;

export const stats = [
  { value: 4.8, decimals: 1, label: "Average Google rating" },
  { value: 25, decimals: 0, label: "Reviews, each one answered" },
  { value: 6, decimals: 0, label: "Treatments, done properly" },
  { value: null, display: "1:1", label: "Always with Shellie" },
] as const;

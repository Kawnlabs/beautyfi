export type PriceRow = { name: string; price: string };

export type Treatment = {
  id: string;
  title: string;
  blurb: string;
  icon: "brows" | "lashes" | "combo" | "manicure" | "pedicure" | "waxing";
  cta: string;
  rows: PriceRow[];
  badge?: string;
  featured?: boolean;
};

export const treatments: Treatment[] = [
  {
    id: "brows",
    title: "Brows",
    blurb: "Threading and tinting, shaped hair by hair.",
    icon: "brows",
    cta: "Book brows",
    rows: [
      { name: "Eyebrow shape", price: "£14" },
      { name: "Eyebrow tint", price: "£12" },
      { name: "Shape & tint", price: "£24" },
      { name: "Hi Fi brows", price: "£28" },
      { name: "Lip or chin", price: "£8" },
    ],
  },
  {
    id: "lashes",
    title: "Lashes",
    blurb: "Your own lashes, curled and set from the root.",
    icon: "lashes",
    cta: "Book lashes",
    rows: [
      { name: "Lash lift", price: "£40" },
      { name: "Eyelash tint", price: "£14" },
      { name: "Lash lift & tint", price: "£45" },
    ],
  },
  {
    id: "combinations",
    title: "Combinations",
    blurb: "Two treatments in one unhurried visit.",
    icon: "combo",
    cta: "Book a combination",
    badge: "Save more",
    featured: true,
    rows: [
      { name: "Brow shape & lip", price: "£20" },
      { name: "Full face thread or wax", price: "£35" },
      { name: "Shellac mani & pedi", price: "£60" },
      { name: "IBX & shellac manicure", price: "£40" },
    ],
  },
  {
    id: "manicures",
    title: "Manicures",
    blurb: "Shape, cuticle care and a finish built to last.",
    icon: "manicure",
    cta: "Book a manicure",
    rows: [
      { name: "File and polish", price: "£22" },
      { name: "French polish", price: "£25" },
      { name: "Luxury manicure", price: "£25" },
      { name: "Shellac manicure", price: "£30" },
      { name: "Shellac French", price: "£35" },
      { name: "IBX nail strengthener", price: "£15" },
    ],
  },
  {
    id: "pedicures",
    title: "Pedicures",
    blurb: "A proper soak, tidy nails and smooth heels.",
    icon: "pedicure",
    cta: "Book a pedicure",
    rows: [
      { name: "File and polish", price: "£22" },
      { name: "Mini pedicure", price: "£25" },
      { name: "Shellac pedicure", price: "£35" },
      { name: "Hand or foot exfoliation", price: "£8" },
      { name: "Hand or foot massage", price: "£8" },
    ],
  },
  {
    id: "waxing",
    title: "Waxing & extras",
    blurb: "Quick, clean and considerate finishing touches.",
    icon: "waxing",
    cta: "Book waxing",
    rows: [
      { name: "Underarm wax", price: "£15" },
      { name: "Forearm wax", price: "£20" },
      { name: "Sides of face", price: "£10" },
      { name: "Cuticle work", price: "£5" },
      { name: "Shellac removal", price: "£10" },
      { name: "Gel polish removal", price: "£15" },
    ],
  },
];

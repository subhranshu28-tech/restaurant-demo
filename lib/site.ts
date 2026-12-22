export const site = {
  name: "Ember & Bone",
  wordmark: "EMBER",
  wordmarkAccent: "& BONE",
  tagline: "Live-fire steakhouse",
  description:
    "A live-fire steakhouse. Hand-cut, dry-aged beef cooked over Argentine charcoal, a serious cellar, and a room built for long evenings.",
  address: {
    line1: "38 Kiln Yard",
    line2: "Shoreditch, London E2 7DP",
    maps:
      "https://www.google.com/maps/search/?api=1&query=38+Kiln+Yard+Shoreditch+London",
  },
  phone: "+44 20 7946 0321",
  phoneHref: "tel:+442079460321",
  email: "table@emberandbone.co.uk",
  hours: [
    { day: "Monday", time: "Closed" },
    { day: "Tuesday – Thursday", time: "17:00 – 23:00" },
    { day: "Friday – Saturday", time: "12:00 – 00:00" },
    { day: "Sunday", time: "12:00 – 20:00" },
  ],
  kitchenNote: "Last orders 45 minutes before close",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "The Cellar List", href: "https://instagram.com" },
  ],
  bookingNote:
    "Tables of up to eight. For larger parties, private dining or buyouts, write to us directly.",
} as const;

export const nav = [
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/story" },
  { label: "Gallery", href: "/gallery" },
  { label: "Visit", href: "/contact" },
] as const;

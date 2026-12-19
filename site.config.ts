import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Makeup by Shareen",
  shortName: "Makeup by Shareen",
  tagline: "Modern, refined event and bridal makeup in Milton, across the GTA and for travel.",
  category: "Event and bridal makeup",
  schemaType: "BeautySalon",
  area: "Milton, ON (GTA and travel)",
  siteUrl: "https://shareen-artistry-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "salon-chic",
    colors: { accent: "#3a0c0e" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Event and bridal makeup in Milton and the GTA",
    headline: "Modern, refined glam for events and weddings",
    subhead: "Makeup by Shareen creates modern, refined event and bridal makeup in Milton, across the GTA and for travel. Think clean, timeless looks with softly sculpted features, seamless matte finishes and warm bronzed glam. DM or email to inquire.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/shareenartistry" },
    images: [
      { src: "/images/post-1.jpg", alt: "Clean, timeless makeup look with neutral tones and a seamless matte finish", width: 3024, height: 3780 },
      { src: "/images/post-4.jpg", alt: "Bronzed glam with a brown monochrome palette", width: 3276, height: 4096 },
      { src: "/images/post-6.jpg", alt: "Bronzed glam with soft brown tones and defined brows", width: 3276, height: 4096 },
    ],
    secondaryCta: { label: "See the looks", href: "#gallery" },
  },

  highlights: [
    "Event and bridal makeup",
    "Modern, refined glam",
    "Milton and the GTA",
    "Available to travel",
  ],

  about: {
    title: "Glam that feels like you",
    body: [
      "Makeup by Shareen is all about modern, refined glam for events and weddings, based in Milton and available across the GTA and for travel.",
      "Looks range from clean, timeless makeup in neutral tones to warm, bronzed glam, always softly sculpted and polished.",
    ],
    image: { src: "/images/post-3.jpg", alt: "Soft neutral makeup look with defined lashes and a natural finish", width: 1217, height: 2160 },
  },

  menu: {
    label: "Services",
    title: "Makeup services",
    variant: "list",
    showPrices: false,
    priceNote: "Message us for pricing and availability for your date.",
    groups: [
      {
        title: "Makeup",
        items: [
          { name: "Event makeup", description: "Modern, refined glam for your next event." },
          { name: "Bridal makeup", description: "A polished bridal look for your wedding day." },
        ],
      },
    ],
    footnote: "Based in Milton, available across the GTA and for travel.",
  },

  gallery: {
    title: "Recent looks",
    items: [
      { src: "/images/post-1.jpg", width: 3024, height: 3780, alt: "Clean, timeless look with neutral tones and a seamless matte finish", caption: "Clean, timeless look", href: "https://www.instagram.com/p/Dgdyez0jZei/" },
      { src: "/images/post-2.jpg", width: 720, height: 900, alt: "Soft neutral makeup with softly sculpted features", caption: "Softly sculpted neutral glam", href: "https://www.instagram.com/p/Dgdyez0jZei/" },
      { src: "/images/post-3.jpg", width: 1217, height: 2160, alt: "Simple look with a lot of impact", caption: "Simple look, lots of impact", href: "https://www.instagram.com/p/DgYvHYmt-Gg/" },
      { src: "/images/post-4.jpg", width: 3276, height: 4096, alt: "Brown monochrome bronzed glam", caption: "Bronzed glam", href: "https://www.instagram.com/p/DfGMHHlIKl5/" },
      { src: "/images/post-5.jpg", width: 3276, height: 4096, alt: "Bronzed glam with a sleek updo", caption: "Bronzed glam with an updo", href: "https://www.instagram.com/p/DfGMHHlIKl5/" },
      { src: "/images/post-6.jpg", width: 3276, height: 4096, alt: "Bronzed glam facing the camera", caption: "Brown monochrome moment", href: "https://www.instagram.com/p/DfGMHHlIKl5/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "shareenartistry",
    embeds: ["https://www.instagram.com/p/Dgdyez0jZei/", "https://www.instagram.com/p/DgYvHYmt-Gg/", "https://www.instagram.com/p/DfGMHHlIKl5/"],
  },

  order: {
    label: "How to book",
    title: "Book your glam",
    intro: "For inquiries and bookings, send a DM or email.",
    headerCtaLabel: "Book",
    dmMessage: "Hi Shareen! I would like to book makeup.\nEvent date:\nEvent type (event or bridal):\nLocation:\nLook preference:",
    links: [
      { label: "DM to book", href: "https://ig.me/m/shareenartistry" },
      { label: "Email to book", href: "mailto:shareenmakeupartistry@gmail.com" },
    ],
    note: "Based in Milton, available across the GTA and for travel.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Send a DM or email shareenmakeupartistry@gmail.com with your date, event type and location." },
    { q: "What services do you offer?", a: "Modern, refined event and bridal makeup." },
    { q: "Where are you based?", a: "Milton, serving the GTA and available to travel." },
  ],

  contact: {
    title: "Contact",
    area: "Milton, ON (GTA and travel)",
    email: "shareenmakeupartistry@gmail.com",
    socials: [
    ],
  },

  seo: {
    title: "Makeup by Shareen | Event and bridal makeup in Milton",
    description: "Modern, refined event and bridal makeup in Milton, across the GTA and for travel. Clean, timeless and bronzed glam looks. Inquire by DM or email.",
    keywords: ["Milton makeup artist", "event makeup Milton", "bridal makeup Milton", "GTA makeup artist"],
    ogPhoto: "/images/og-photo.jpg",
  },
};

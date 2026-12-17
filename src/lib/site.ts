export const site = {
  name: "Between Global",
  url: "https://betweenglobal.com",
  tagline: "Founders on every brief.",
  title: "Between Global · A founder-led business growth collective",
  description:
    "Between Global is a founder-led business growth collective in Kerala. Independent specialists in branding, business consulting, digital marketing, social media marketing, websites and SEO form one team around your business, and you work with them directly.",
  email: "mail@betweenglobal.com",
  phones: [
    { label: "+91 99470 76790", href: "tel:+919947076790" },
    { label: "+91 80753 96790", href: "tel:+918075396790" },
    { label: "+91 88487 92235", href: "tel:+918848792235" },
  ],
  whatsappNumber: "919947076790",
  region: "Kerala",
  country: "IN",
  // Fill these in when the profiles are live. Empty ones are not rendered.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
} as const;

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const waMessages = {
  general: "Hi between global, I'd like to talk about my business.",
  freeCheck:
    "Hi between global, I'd like a free check of how my business shows up on Google and in AI answers.",
  coffee: "Hi between global, I'd like a coffee chat.",
};

/** Pages of the site. Home sections are linked as "/#id"; on the homepage these scroll in place. */
export const pages = {
  home: "/",
  team: "/team",
  what: "/what-we-do",
  work: "/work",
  build: "/build-your-room",
  collective: "/the-collective",
  beyond: "/beyond-marketing",
} as const;

export const nav = [
  { label: "The collective", href: pages.collective },
  { label: "The team", href: pages.team },
  { label: "Beyond marketing", href: pages.beyond },
  { label: "What we do", href: pages.what },
  { label: "Work", href: pages.work },
  { label: "FAQ", href: "#faq" },
] as const;

export const footerNav = {
  explore: [
    { label: "The collective", href: pages.collective },
    { label: "The team", href: pages.team },
    { label: "Beyond marketing", href: pages.beyond },
    { label: "What we do", href: pages.what },
    { label: "Work", href: pages.work },
  ],
  start: [
    { label: "Build your room", href: pages.build },
    { label: "How we work", href: "/#how-we-work" },
    { label: "FAQ", href: "#faq" },
  ],
};

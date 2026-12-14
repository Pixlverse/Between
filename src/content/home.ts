// All homepage copy lives here so it can be edited without touching layout code.
// " " is a non-breaking space, used to avoid one-word last lines.

/**
 * Hero "Build your room" board: each service brings in the specialists who lead it.
 * Arun (client relations) joins every room as the first call.
 * IDs are team initials (see `team` below).
 */
export const roomServices = [
  { label: "Brand and strategy", short: "Brand & strategy", people: ["AV", "SJ"] },
  { label: "Business consulting", short: "Consulting", people: ["AV", "VK"] },
  { label: "Digital marketing", short: "Digital marketing", people: ["VK", "LJ"] },
  { label: "Social media", short: "Social media", people: ["LJ", "SK"] },
  { label: "Website", short: "Website", people: ["PX", "JM"] },
  { label: "Search · SEO, AEO, GEO", short: "SEO · AEO · GEO", people: ["VK", "PX"] },
  { label: "Content", short: "Content", people: ["SK"] },
  { label: "Design, photo and video", short: "Design & video", people: ["JM"] },
];

export const roomAlwaysIn = "AR";

/** The conversation that floats beside the core of the hero installation. */
export const roomChat = [
  { from: "You", text: "Leads are down this week. Why?", mine: true },
  { from: "AV", text: "Found it. The new offer is confusing. Fix ready Friday." },
  { from: "LJ", text: "Old ad paused. New one goes live tonight." },
  { from: "You", text: "Call at 4?", mine: true },
  { from: "AR", text: "Booked. The whole room will be there." },
];

export const gapCards = [
  { from: "idea", to: "impact", text: "You have the idea. We make it land.", tilt: -1.6 },
  { from: "brand", to: "buyer", text: "You know who you are. We make sure they see it.", tilt: 1.2 },
  { from: "lead", to: "sale", text: "Enquiries come in. We help you close them.", tilt: 1.4 },
  { from: "human", to: "AI", text: "Customers ask AI now. We make sure it names you.", tilt: -1.1 },
];

export const pillars = [
  {
    title: "Independent specialists",
    text: "Each of us runs an independent practice. Senior people, with our own names on the work and nothing to hide behind.",
  },
  {
    title: "Direct access",
    text: "You talk to the person doing the work. No account managers, no relay, no juniors learning on your budget.",
  },
  {
    title: "Shared ownership",
    text: "Everyone in your room owns a part of the result. We think like partners in your business, not vendors on a list.",
  },
  {
    title: "Formed around you",
    text: "Your team is built for your brief. Need only brand and consulting? Then that is your room, and your price.",
  },
];

export const stats = [
  { value: 100, suffix: "+", label: "clients served" },
  { value: 8, suffix: "", label: "countries" },
  { value: 11, suffix: "", label: "years with one client" },
  { value: 0, suffix: "", label: "account managers", accent: true },
];

export const comparison = [
  { eyebrow: "A freelancer gives you", title: "One skill.", text: "Great at one thing, stretched thin on the rest." },
  { eyebrow: "An agency gives you", title: "Layers.", text: "Account managers between you and the people doing the work." },
  {
    eyebrow: "The collective gives you",
    title: "One team of owners.",
    text: "Senior specialists who come together as one team for your business, work with you directly, and share the result.",
    dark: true,
  },
];

export type TeamMember = {
  initials: string;
  name: string;
  role: string;
  bio: string;
  stats: [{ value: string; label: string }, { value: string; label: string }];
  lead?: boolean;
  /** A studio rather than a person (affects structured data only). */
  org?: boolean;
  /** Portrait in /public, e.g. "/team/vk.jpg". Until set, a monogram portrait is drawn. */
  photo?: string;
  /** For a studio: its wordmark (light version), shown in place of a portrait. */
  logo?: { src: string; width: number; height: number };
};

export const team: TeamMember[] = [
  {
    initials: "VK",
    name: "Vineeth Kumar V",
    role: "Founder · Growth and search",
    bio: "Connects organic and AI search, Google Business Profile, ads and email. Wrote website content in 8 languages for a Sweden-based site.",
    stats: [{ value: "2020", label: "in marketing since" }, { value: "15+", label: "brands" }],
    lead: true,
  },
  {
    initials: "AV",
    name: "Ananthu Vasudev",
    role: "Brand and strategy",
    bio: "Looks at the whole business before the marketing. Clients across 5 countries. LinkedIn Top Voice India 2024.",
    stats: [{ value: "16+", label: "years of experience" }, { value: "11+", label: "in branding" }],
    lead: true,
  },
  {
    initials: "AR",
    name: "Arun Reji Thannickal",
    role: "Client relations",
    bio: "The first call for every client. M.Sc. in Project Management, UK.",
    stats: [{ value: "8", label: "brands handled" }, { value: "10", label: "years of work" }],
  },
  {
    initials: "SK",
    name: "Sreeja K",
    role: "Content planning and writing",
    bio: "Content ideas, plans and writing, in Malayalam and English. Presents on video.",
    stats: [{ value: "2020", label: "in content since" }, { value: "12", label: "brands" }],
  },
  {
    initials: "JM",
    name: "Jayasree Menon V",
    role: "Design, photo, video and web",
    bio: "Master's in Fine Arts. Equally strong in photo and video, design and editing, and web.",
    stats: [{ value: "10+", label: "years in Dubai" }, { value: "3", label: "core skills" }],
  },
  {
    initials: "LJ",
    name: "Lijo John",
    role: "Ads and social media",
    bio: "Social media, page management, Meta Ads and Google Ads.",
    stats: [{ value: "25+", label: "clients" }, { value: "12+", label: "countries" }],
  },
  {
    initials: "PX",
    name: "Pixlverse",
    org: true,
    logo: { src: "/brand/pixlverse-light.png", width: 800, height: 203 },
    role: "Web development",
    bio: "A dedicated engineer. Websites for local, national and international brands.",
    stats: [{ value: "25+", label: "brands" }, { value: "4", label: "countries" }],
  },
  {
    initials: "SJ",
    name: "Dr. Savio Jacob",
    role: "Branding consultant",
    bio: "A practising dentist, in creative marketing since 17. Branding, content and AI.",
    stats: [{ value: "15", label: "brands and websites" }, { value: "BDS", label: "dentist" }],
  },
];

export const beyond = [
  { title: "Lead quality", text: "Are these the right people? Which leads turn into sales, and which never do." },
  { title: "When leads drop", text: "We find out why, and what changed in the market, the offer or the follow-up." },
  { title: "When leads rise", text: "We find out what worked, so you can do more of it." },
  { title: "Trends and analysis", text: "What the numbers say about your business, not just your posts." },
  { title: "Sales strategy", text: "How enquiries are answered, followed up, priced and closed." },
  { title: "Your product", text: "What customers ask for and complain about, fed back into what you sell." },
];

export const beyondWhole = {
  title: "Your whole business",
  text: "We share insights on your business as a whole, from what we see, search and find out along the way.",
};

export const featuredServices = [
  {
    eyebrow: "Where we start",
    title: "Brand and strategy",
    text: "Who you are, who you are for, and the plan to grow. Everything else we do carries it.",
    tags: ["Brand identity", "Positioning", "Growth strategy"],
    tone: "dark" as const,
  },
  {
    eyebrow: "Beyond marketing",
    title: "Business consulting",
    text: "Sometimes a business needs a conversation more than a campaign. A chat, a discussion, the right questions, or advice, from founders who have built and run businesses of their own.",
    tags: ["Lead quality", "Sales strategy", "Pricing", "Product"],
    tone: "accent" as const,
  },
];

export const services = [
  { title: "Digital marketing", text: "Ads, search and social, run as one plan" },
  { title: "Social media marketing", text: "Pages, posts and Meta Ads that pay their way" },
  { title: "Website", text: "A site that brings calls, not just visits" },
  { title: "Search", text: "SEO, AEO and GEO: found on Google, named by AI" },
  { title: "Content", text: "What you say, in Malayalam and English" },
  { title: "Design, photo and video", text: "How your brand looks and moves" },
];

// Connection web: node positions are in a 640×640 space (centre of each label).
export const webNodes = [
  { id: "brand", label: "Brand identity", x: 320, y: 73.6 },
  { id: "content", label: "Content and design", x: 512.6, y: 166.4 },
  { id: "social", label: "Social media", x: 560.2, y: 374.8 },
  { id: "meta", label: "Meta Ads", x: 426.9, y: 542 },
  { id: "google", label: "Google Ads", x: 213.1, y: 542 },
  { id: "seo", label: "SEO · AEO · GEO", x: 79.8, y: 374.8 },
  { id: "website", label: "Website", x: 127.4, y: 166.4, accent: true },
] as const;

export type WebNodeId = (typeof webNodes)[number]["id"];

/** Strong links are drawn in blue, the rest in grey. */
export const webEdges: { a: WebNodeId; b: WebNodeId; strong?: boolean }[] = [
  { a: "brand", b: "social" },
  { a: "brand", b: "meta" },
  { a: "brand", b: "google" },
  { a: "brand", b: "seo" },
  { a: "content", b: "meta" },
  { a: "content", b: "google" },
  { a: "content", b: "seo" },
  { a: "content", b: "website" },
  { a: "social", b: "google" },
  { a: "social", b: "website" },
  { a: "meta", b: "google" },
  { a: "google", b: "seo" },
  { a: "brand", b: "content", strong: true },
  { a: "brand", b: "website", strong: true },
  { a: "content", b: "social", strong: true },
  { a: "social", b: "meta", strong: true },
  { a: "social", b: "seo", strong: true },
  { a: "meta", b: "seo", strong: true },
  { a: "meta", b: "website", strong: true },
  { a: "google", b: "website", strong: true },
  { a: "seo", b: "website", strong: true },
];

export const connections = [
  { title: "Brand identity", text: "Seen everywhere, it settles in people's minds, and they choose you." },
  { title: "Website", text: "Powers your SEO, makes Google Ads convert, and gives Meta Ads a place to land." },
  { title: "Social media + Meta Ads", text: "Posts give ads proof. Ads give posts reach." },
  { title: "SEO + Meta Ads + social", text: "Together, they bring better leads than any one of them alone." },
  { title: "Content and design", text: "One story and one look, on every channel." },
];

export const searchModes = [
  { title: "Found on Google", tag: "SEO", text: "When someone searches, you show up on Google and Google Maps." },
  { title: "The direct answer", tag: "AEO", text: "When someone asks a question, Google or a voice assistant gives your answer." },
  { title: "Named by AI", tag: "GEO", text: "When someone asks ChatGPT or Gemini for a suggestion, it names you." },
];

export const process = [
  { title: "Hello", text: "We take your call and run a short discovery." },
  { title: "Plan", text: "We shape the plan, in plain words." },
  { title: "Your room", text: "The specialists your brief needs. No one else." },
  { title: "One price", text: "One plan, one quote, one point of contact.", accent: true },
  { title: "Check-ins", text: "Straight with the people doing the work." },
  { title: "Launch and review", text: "We launch, measure and plan what's next." },
];

export const projects = [
  {
    sector: "Product company · Sweden",
    name: "Antutive AB",
    text: "Overall marketing and branding for the products of a Sweden-based product company.",
    team: "Ananthu (lead), Dr. Savio, Vineeth, Jayasree, Lijo",
    tags: ["Marketing", "Branding", "Europe"],
  },
  {
    sector: "Healthcare · Kochi",
    name: "Indira Gandhi Co-operative Hospital",
    text: "Website rework from scratch: structure and positioning, plus SEO, AEO and GEO.",
    team: "Ananthu (lead), Sreeja, Vineeth, Pixlverse, Jayasree, Dr. Savio",
    tags: ["Website rework", "SEO · AEO · GEO"],
  },
  {
    sector: "International travel",
    name: "MGM Trips",
    text: "Digital marketing for an international travel company.",
    team: "Ananthu, Sreeja, Jayasree, Arun, Vineeth, Dr. Savio",
    tags: ["Digital marketing"],
  },
  {
    sector: "Mobility",
    name: "Ridex Rentals",
    text: "SEO, AEO and GEO, Google Ads, Google Business Profile and social media.",
    team: "Ananthu, Arun, Vineeth, Lijo, Dr. Savio",
    tags: ["SEO · AEO · GEO", "Google Ads", "Social"],
  },
  {
    sector: "Mobility",
    name: "OwnDrive",
    text: "SEO, AEO and GEO, Google Ads, Google Business Profile and social media.",
    team: "Ananthu, Arun, Vineeth, Lijo, Dr. Savio",
    tags: ["SEO · AEO · GEO", "Google Ads", "Social"],
  },
  {
    sector: "Wellness",
    name: "Swetaranya Ayurvedasram",
    text: "Marketing for 11 years, plus a complete website revamp, SEO and GEO, for clients across the globe.",
    team: "Ananthu (lead), with the whole team",
    tags: ["11 years", "Website revamp", "Global"],
  },
];

export const campaigns = [
  {
    sector: "Advertising · Retail",
    title: "The first Malayalam ad on Zomato",
    text: "Planned for Allen & Habour Opticals. Team ·",
    by: "Ananthu, Lijo",
    badge: "A first on Zomato",
  },
  {
    sector: "Travel · Social media",
    title: "Travel Beyond Sight",
    text: "A social media campaign for Alisha Travels, as a consultant for Hiwaga Makers. By",
    by: "Ananthu",
    badge: "Social campaign",
  },
];

export type RouteIcon = "coffee" | "notes" | "laptop" | "calendar";

export const routes: {
  route: string;
  title: string;
  text: string;
  icon: RouteIcon;
  cta: { label: string; kind: "whatsapp" | "anchor"; href: string };
  dark?: boolean;
}[] = [
  {
    route: "Route A",
    title: "A coffee chat",
    text: "Meet one of us, no agenda. You pay for the coffee.",
    icon: "coffee",
    cta: { label: "Chat on WhatsApp", kind: "whatsapp", href: "coffee" },
  },
  {
    route: "Route B",
    title: "Consulting",
    text: "A chat, a discussion, the right questions, or advice.",
    icon: "notes",
    cta: { label: "Tell us what you need", kind: "anchor", href: "/build-your-room#consult" },
  },
  {
    route: "Route C",
    title: "A service",
    text: "One project, or a few, done end to end.",
    icon: "laptop",
    cta: { label: "Build your room", kind: "anchor", href: "/build-your-room#room" },
    dark: true,
  },
  {
    route: "Route D",
    title: "Ongoing support",
    text: "A team on retainer, month after month.",
    icon: "calendar",
    cta: { label: "Build your room", kind: "anchor", href: "/build-your-room#room" },
  },
];

export const faqs = [
  {
    q: "What is between global?",
    a: "A founder-led business growth collective. Independent specialists in brand, strategy, marketing and search come together as one team for each client, and think about your sales, not just your marketing.",
  },
  {
    q: "How is that different from an agency?",
    a: "An agency hires staff and puts account managers between you and them. We have none. Each specialist runs an independent practice, works with you directly, and shares ownership of the result.",
  },
  {
    q: "Who will I actually work with?",
    a: "The specialists in your room, by name. The people you meet are the people who do the work.",
  },
  {
    q: "Do you only do marketing?",
    a: "No. Branding and business consulting are core to what we do. We look at lead quality, sales follow-up, pricing and product too, and work with your sales team. That is the benefit of a team of founders.",
  },
  {
    q: "How do you price a project?",
    a: "Your team builds one plan with one price, shared by a single point of contact. You only pay for the specialists your brief needs.",
  },
  {
    q: "What are AEO and GEO?",
    a: "AEO makes you the answer in Google's answer boxes. GEO makes AI tools like ChatGPT name you.",
  },
  {
    q: "What does it cost to start?",
    a: "Nothing. The first conversation is free.",
  },
];

export const contactFields = [
  { name: "business", label: "What does your business do?", placeholder: "Your business and where you are" },
  { name: "gap", label: "What's missing?", placeholder: "The gap, in your own words", multiline: true },
  { name: "timing", label: "How soon?", placeholder: "This month · This quarter · Exploring" },
  { name: "contact", label: "How do we reach you?", placeholder: "Name, phone, email" },
];

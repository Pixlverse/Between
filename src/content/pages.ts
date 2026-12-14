// Copy for the Team, What we do, Work and Build your room pages.
// " " is a non-breaking space, used to avoid one-word last lines.
// People are referred to by their initials (see `team` in ./home).

/** The eight services, in order, with who is in the room for each. */
export const serviceRooms = [
  { label: "Brand and strategy", people: ["AV", "SJ", "JM", "SK", "VK"] },
  { label: "Business consulting", people: ["AV", "VK", "SJ"] },
  { label: "Digital marketing", people: ["VK", "LJ", "AV"] },
  { label: "Social media marketing", people: ["LJ", "SK", "JM", "AV"] },
  { label: "Website", people: ["PX", "VK", "AV"] },
  { label: "Search · SEO, AEO, GEO", people: ["VK"] },
  { label: "Content", people: ["SK", "AV", "SJ", "VK"] },
  { label: "Design, photo and video", people: ["JM"] },
];

/** Short first names, as used in "In the room" lines. */
export const shortName: Record<string, string> = {
  VK: "Vineeth",
  AV: "Ananthu",
  AR: "Arun",
  SK: "Sreeja",
  JM: "Jayasree",
  LJ: "Lijo",
  PX: "Pixlverse",
  SJ: "Dr. Savio",
};

/** The labels used in the hero visual of every inner page. */
export const heroServices = [
  "Brand and strategy",
  "Business consulting",
  "Digital marketing",
  "Social media",
  "Website",
  "Search · SEO, AEO, GEO",
  "Content",
  "Design, photo and video",
];

/* ---------------------------------------------------------------- Team */

export const teamPage = {
  eyebrow: "The team",
  title: "Eight founders. One team for you.",
  lead: "a founder-led business growth collective. For each business, the right ones form your room, and you work with them directly.",
  stats: [
    { value: 8, suffix: "", label: "independent specialists" },
    { value: 100, suffix: "+", label: "clients served" },
    { value: 8, suffix: "", label: "countries" },
    { value: 0, suffix: "", label: "account managers" },
  ],
  people: {
    eyebrow: "Meet the people",
    title: "The people doing the work.",
    note: "No juniors. No account managers. Each of us runs our own practice, and works with you directly.",
  },
  rooms: {
    eyebrow: "Who was in each room",
    title: "Different briefs. Different rooms.",
    note: "A square means that person was in the room. A ringed square means they led it.",
  },
  formed: {
    eyebrow: "How your room is formed",
    title: "Not an agency. A collective of founders.",
    note: "Independent specialists who form one team around your business, work with you directly, and answer for the result.",
    steps: [
      { title: "Your brief", text: "You tell us what you need, and what's missing." },
      { title: "Your room", text: "The specialists your brief needs. No one else." },
      { title: "One team, one price", text: "One plan, one quote, and a direct line to the people doing the work." },
    ],
    principles: [
      { title: "Direct access", text: "You talk to the person doing the work. No account managers, no relay." },
      { title: "Shared ownership", text: "Everyone in your room owns a part of the result." },
      { title: "Formed around you", text: "Need only brand and consulting? Then that is your room, and your price." },
    ],
  },
  cta: { title: "Want this team in your room?", text: "Tell us what you need. We'll show you who's in your room." },
};

export type Profile = {
  initials: string;
  /** When the role on this page is longer than on the homepage. */
  role?: string;
  link?: { label: string; href: string };
  bio: string;
  facts: { value: string; label: string }[];
  focus: string[];
  workedOn: string[];
};

export const profiles: Profile[] = [
  {
    initials: "VK",
    role: "Founder · Growth marketing and search",
    bio: "Vineeth treats marketing as a business problem first. He connects organic and AI search, Google Business Profile, paid ads and email into one growth plan. An engineer by training, he has worked on 15+ brands since 2020. On every project, he makes sure the business is easy to find on Google and easy for AI to name. One recent small win: website content in eight languages for a Sweden-based website.",
    facts: [
      { value: "2020", label: "in marketing since" },
      { value: "15+", label: "brands" },
      { value: "B.E.", label: "Engineering" },
    ],
    focus: ["SEO, AEO and GEO", "Growth strategy", "Website content", "Google and Meta Ads"],
    workedOn: ["Antutive AB", "IGCH", "MGM Trips", "Ridex Rentals", "OwnDrive", "Swetaranya"],
  },
  {
    initials: "AV",
    link: { label: "ananthu.in", href: "https://ananthu.in" },
    bio: "Ananthu looks at the whole business before the marketing. He turns one clear idea into brand, content and campaigns, and plans how every website should work. He brings 16+ years of professional experience, 11+ of them in branding and marketing, and has worked with 60+ clients across 5 countries. He was named a LinkedIn Top Voice India in 2024.",
    facts: [
      { value: "16+", label: "years of experience" },
      { value: "11+", label: "in branding and marketing" },
      { value: "60+", label: "clients, 5 countries" },
    ],
    focus: ["Strategy and positioning", "Branding", "Business consulting", "Website planning"],
    workedOn: [
      "Antutive AB",
      "Swetaranya",
      "Petklin Multi-Speciality Center",
      "Zeiq Academy",
      "Sreedhareeyam Ayurveda",
      "Victoria Realtors",
      "Edwartens UK",
    ],
  },
  {
    initials: "AR",
    bio: "Arun is the first call for every client. He listens, runs the discovery and keeps the plan moving, so you always know where your work stands. A civil engineer with a master's in project management from Teesside University, UK, he has handled 8 brands across marketing, creative and project teams. He brings clear plans and calm communication.",
    facts: [
      { value: "M.Sc.", label: "Project Management, UK" },
      { value: "8", label: "brands handled" },
      { value: "10", label: "years of work" },
    ],
    focus: ["Client relations", "Discovery", "Project coordination"],
    workedOn: ["MGM Trips", "Ridex Rentals", "OwnDrive", "Swetaranya"],
  },
  {
    initials: "SK",
    bio: "Sreeja plans what a brand says, and when. She shapes content ideas, builds the calendar and writes the content, in Malayalam and in English. In marketing and content since 2020, she has worked on 12 brands so far. She also presents on video, so the message comes with a face and a voice.",
    facts: [
      { value: "2020", label: "in content since" },
      { value: "12", label: "brands so far" },
      { value: "2", label: "languages" },
    ],
    focus: ["Content ideas", "Content planning", "Copywriting", "Video presentation"],
    workedOn: ["IGCH", "MGM Trips", "Swetaranya", "Decorsby Merge"],
  },
  {
    initials: "JM",
    bio: "Jayasree holds a master's in fine arts. She spent 10+ years with firms in Dubai, working as a photojournalist, photographer, videographer, video editor and web developer. She is equally strong in all three of her areas: photo and video, design and editing, and web design and development. She makes sure a brand looks right everywhere it shows up.",
    facts: [
      { value: "10+", label: "years in Dubai" },
      { value: "3", label: "core skills" },
      { value: "Master's", label: "in Fine Arts" },
    ],
    focus: ["Photo and video", "Design and editing", "Web design and development"],
    workedOn: [
      "Antutive AB",
      "IGCH",
      "MGM Trips",
      "Swetaranya",
      "Think Properties",
      "The New Indian Express",
      "The Times of India",
      "Hue Hub",
    ],
  },
  {
    initials: "LJ",
    bio: "Lijo runs social media and ads that pay their way. He manages pages, plans campaigns and runs Meta Ads and Google Ads. He has worked with 25+ clients, with Meta Ads running in 12+ countries. He keeps a close eye on the numbers, so the budget goes where the leads come from.",
    facts: [
      { value: "25+", label: "clients" },
      { value: "12+", label: "countries" },
      { value: "Meta · Google", label: "ads" },
    ],
    focus: ["Social media", "Page management", "Meta Ads", "Google Ads"],
    workedOn: ["Antutive AB", "Ridex Rentals", "OwnDrive", "Swetaranya", "Hiwaga Makers", "Guider Overseas", "Aryabrahma"],
  },
  {
    initials: "PX",
    link: { label: "pixlverse.in", href: "https://pixlverse.in" },
    bio: "Pixlverse is a dedicated engineering studio that builds websites for local, national and international brands across industries. It has built for 25+ brands, with projects delivered in 4 countries. Software engineering by day and web development by night, it cares about speed, security and clean code. It keeps your site fast, safe and easy to update after launch.",
    facts: [
      { value: "25+", label: "brands" },
      { value: "4", label: "countries" },
      { value: "Engineer", label: "by profession" },
    ],
    focus: ["Website design", "Development", "Speed and security", "Website care"],
    workedOn: [
      "IGCH",
      "Swetaranya",
      "Hiwaga Makers",
      "Mio Pizzeria",
      "Alisha Tours & Travels",
      "AJ Homes & Lettings",
      "Komath & Associates",
      "Evolvers",
    ],
  },
  {
    initials: "SJ",
    bio: "Dr. Savio is a practising dentist who has been in creative marketing since he was 17, straight after Plus Two. He has worked on around 15 brands and websites, for national and international clients. He advises on branding, creative direction, content and the use of AI. He brings a fresh, outside eye to every brief.",
    facts: [
      { value: "15", label: "brands and websites" },
      { value: "17", label: "age he started" },
      { value: "BDS", label: "dentist" },
    ],
    focus: ["Branding", "Creative direction", "Marketing and content", "AI assistance"],
    workedOn: ["Antutive AB", "IGCH", "MGM Trips", "Ridex Rentals", "OwnDrive", "Swetaranya", "Soul AI", "Ermn", "The Bridge"],
  },
];

/* ---------------------------------------------------------------- Work */

export const workPage = {
  eyebrow: "Work",
  title: "Different briefs. Different rooms.",
  lead: "Every project here was run by a team of us, formed around the brief. Look at what each business needed, and who was in the room.",
  stats: [
    { value: 100, suffix: "+", label: "clients served" },
    { value: 8, suffix: "", label: "countries" },
    { value: 11, suffix: "", label: "years with one client" },
    { value: 6, suffix: "", label: "team projects on this page" },
  ],
  projectsHead: {
    eyebrow: "Team projects",
    title: "Who needed what, and who was in the room.",
    note: "We share the brief and the team. Ask us for case details, numbers and references on any of these.",
  },
  campaignsHead: { eyebrow: "Campaigns and firsts", title: "Ideas that people noticed." },
  brandsHead: {
    eyebrow: "Brands we have worked with",
    title: "More names, more rooms.",
    note: "Brands our members have worked with, on their own and together, across India, the Middle East, the UK and Europe.",
  },
  cta: { title: "Your brief could be next.", text: "Tell us what you need. We'll show you who's in your room." },
};

export type CaseStudy = {
  sector: string;
  name: string;
  /** Short name used in the team page's room grid. */
  short: string;
  /** One line used in the team page's room grid. */
  gist: string;
  text: string;
  tags: string[];
  /** Initials, in the order they are listed. */
  room: string[];
  lead?: string;
  roomLabel: string;
};

export const caseStudies: CaseStudy[] = [
  {
    sector: "Product company · Sweden",
    name: "Antutive AB",
    short: "Antutive AB",
    gist: "Marketing and branding · Sweden",
    text: "A Sweden-based product company. We handle the overall marketing and branding of its products, including website content in eight languages for its family app.",
    tags: ["Marketing", "Branding", "Website content", "8 languages", "Europe"],
    room: ["AV", "SJ", "VK", "JM", "LJ"],
    lead: "AV",
    roomLabel: "5 specialists",
  },
  {
    sector: "Healthcare · Kochi",
    name: "Indira Gandhi Co-operative Hospital",
    short: "Indira Gandhi Co-operative Hospital",
    gist: "Website, SEO · Kochi",
    text: "A website rework from scratch for a co-operative hospital in Kochi: structure and positioning first, then SEO, AEO and GEO so patients can find it.",
    tags: ["Positioning", "Website rework", "Content", "SEO · AEO · GEO"],
    room: ["AV", "SK", "VK", "PX", "JM", "SJ"],
    lead: "AV",
    roomLabel: "6 specialists",
  },
  {
    sector: "International travel",
    name: "MGM Trips",
    short: "MGM Trips",
    gist: "Digital marketing",
    text: "Digital marketing for an international travel company, from content and design to how it shows up online.",
    tags: ["Digital marketing", "Content", "Design"],
    room: ["AV", "SK", "JM", "AR", "VK", "SJ"],
    roomLabel: "6 specialists",
  },
  {
    sector: "Mobility",
    name: "Ridex Rentals",
    short: "Ridex Rentals",
    gist: "Search, ads, social",
    text: "Search, ads and social for a rental brand: SEO, AEO and GEO, Google Ads, Google Business Profile and social media, planned as one.",
    tags: ["SEO · AEO · GEO", "Google Ads", "Google Business Profile", "Social media"],
    room: ["AV", "AR", "VK", "LJ", "SJ"],
    roomLabel: "5 specialists",
  },
  {
    sector: "Mobility · Kottayam",
    name: "OwnDrive",
    short: "OwnDrive",
    gist: "Search, ads, social",
    text: "The same joined-up plan for a self-drive brand: found on Google and Maps, seen on social, and backed by ads.",
    tags: ["SEO · AEO · GEO", "Google Ads", "Google Business Profile", "Social media"],
    room: ["AV", "AR", "VK", "LJ", "SJ"],
    roomLabel: "5 specialists",
  },
  {
    sector: "Wellness",
    name: "Swetaranya Ayurvedasram",
    short: "Swetaranya Ayurvedasram",
    gist: "11 years of marketing",
    text: "Eleven years of marketing, a complete website revamp, and SEO and GEO, for an Ayurveda centre with clients across the globe.",
    tags: ["11 years", "Website revamp", "SEO · GEO", "Meta Ads", "Global clients"],
    room: ["AV", "AR", "VK", "SK", "JM", "LJ", "PX", "SJ"],
    lead: "AV",
    roomLabel: "8 specialists, the whole team",
  },
];

export const workCampaigns = [
  {
    sector: "Advertising · Retail",
    title: "The first Malayalam ad on Zomato",
    text: "Planned for Allen & Habour Opticals.",
    by: "Ananthu, Lijo",
    badge: "A first on Zomato",
  },
  {
    sector: "Travel · Social media",
    title: "Travel Beyond Sight",
    text: "A social media campaign for Alisha Travels, as a consultant for Hiwaga Makers.",
    by: "Ananthu",
    badge: "Social campaign",
  },
];

export const brands: { name: string; with?: string }[] = [
  { name: "Petklin Multi-Speciality Center", with: "Hiwaga Makers" },
  { name: "Zeiq Academy", with: "Hiwaga Makers" },
  { name: "Edwartens UK", with: "Hiwaga Makers" },
  { name: "Decorsby Merge", with: "Hiwaga Makers" },
  { name: "Mio Pizzeria", with: "Hiwaga Makers" },
  { name: "Alisha Tours & Travels", with: "Hiwaga Makers" },
  { name: "Allen & Habour Opticals", with: "Hiwaga Makers" },
  { name: "Sreedhareeyam Ayurveda", with: "The Bridge" },
  { name: "Victoria Realtors", with: "The Bridge" },
  { name: "Think Properties" },
  { name: "The New Indian Express" },
  { name: "The Times of India" },
  { name: "Hue Hub" },
  { name: "Hiwaga Makers" },
  { name: "AJ Homes & Lettings" },
  { name: "Komath & Associates" },
  { name: "Evolvers" },
  { name: "Guider Overseas" },
  { name: "Aryabrahma" },
  { name: "Soul AI" },
  { name: "Ermn" },
  { name: "The Bridge" },
];

/* ---------------------------------------------------------- What we do */

export const whatPage = {
  eyebrow: "What we do",
  title: "From brand to sales, planned as one.",
  lead: "Branding and business consulting at the core, with digital marketing, social media, websites, search and content around them. Pick one, or several. Your room is formed around what you need.",
  coreHead: {
    eyebrow: "At the core",
    title: "Two things most marketing teams skip.",
    note: "Before posts and ads, two questions: who you are, and how your business actually grows. We start there.",
  },
  core: [
    {
      eyebrow: "Where we start",
      title: "Brand and strategy",
      text: "Who you are, who you are for, and the plan to grow. Everything else we do carries it, from your logo to your last ad.",
      tags: ["Brand identity", "Naming", "Positioning", "Rebranding", "Growth strategy", "Go-to-market"],
      goodFor: "a new business, a rebrand, or a brand that undersells what you do.",
      room: ["AV", "SJ", "JM", "SK", "VK"],
    },
    {
      eyebrow: "Beyond marketing",
      title: "Business consulting",
      text: "Sometimes a business needs a conversation more than a campaign. A chat, a discussion, the right questions, honest suggestions, or advice for a decision, from founders who have built and run businesses of their own.",
      tags: ["Chats and discussions", "The right questions", "Lead quality", "Sales strategy", "Pricing", "Expansion"],
      goodFor: "talking an idea through, leads that do not turn into sales, or a next step to plan.",
      room: ["AV", "VK", "SJ"],
    },
  ],
  aroundHead: {
    eyebrow: "Around the core",
    title: "Everything a growing business needs.",
    note: "Each one is led by the specialist who does it best. Your room only includes the ones your brief needs.",
  },
  around: [
    {
      title: "Digital marketing",
      text: "Ads, search and social, run as one plan, so every rupee works with the others.",
      tags: ["Campaign planning", "Google Ads", "Meta Ads", "Reporting"],
      room: ["VK", "LJ", "AV"],
    },
    {
      title: "Social media marketing",
      text: "Pages, posts and Meta Ads that pay their way, not just collect likes.",
      tags: ["Page management", "Content calendar", "Meta Ads", "Community"],
      room: ["LJ", "SK", "JM", "AV"],
    },
    {
      title: "Website",
      text: "A site that brings calls, not just visits. Planned for people, built to be found.",
      tags: ["Structure and content", "Design", "Development", "Website care"],
      room: ["PX", "VK", "AV"],
    },
    {
      title: "Search",
      text: "SEO, AEO and GEO: found on Google, and named when people ask AI.",
      tags: ["SEO", "AEO", "GEO", "Google Business Profile"],
      room: ["VK"],
    },
    {
      title: "Content",
      text: "What you say, in Malayalam and English, planned and written to be read.",
      tags: ["Content ideas", "Copywriting", "Video presentation", "Website content"],
      room: ["SK", "AV", "SJ", "VK"],
    },
    {
      title: "Design, photo and video",
      text: "How your brand looks and moves, on every screen and every page.",
      tags: ["Graphic design", "Photography", "Videography", "Editing"],
      room: ["JM"],
    },
  ],
  waysHead: {
    eyebrow: "How to work with us",
    title: "Three ways in. One price for your room.",
    note: "You only pay for the specialists your brief needs, and you always know where things stand.",
  },
  ways: [
    { title: "One-time project", text: "A clear start and a clear finish. A brand, a website, a launch." },
    { title: "Monthly support", text: "Ongoing work, every month, with a monthly report in plain language." },
    { title: "Consulting", text: "A chat, a discussion, the right questions, or advice when you need it." },
  ],
  faqs: [
    {
      q: "Can I pick just one service?",
      a: "Yes. Your room is formed around your brief. Need only brand and consulting? Then that is your room, and your price.",
    },
    {
      q: "Do you only do marketing?",
      a: "No. Branding and business consulting are core to what we do. We look at lead quality, sales follow-up, pricing and product too, and work with your sales team. That is the benefit of a team of founders.",
    },
    {
      q: "What are SEO, AEO and GEO?",
      a: "SEO gets you found on Google and Google Maps. AEO makes you the answer in Google's answer boxes. GEO makes AI tools like ChatGPT name you.",
    },
    { q: "Do you write in Malayalam?", a: "Yes. Content is planned and written in Malayalam and English." },
    {
      q: "Who will I actually work with?",
      a: "The specialists in your room, by name. The people you meet are the people who do the work.",
    },
    { q: "What does it cost to start?", a: "Nothing. The first conversation is free." },
  ],
};

/* ------------------------------------------------------ Build your room */

export const buildPage = {
  eyebrow: "Build your room",
  title: "Build your room.",
  lead: "Tell us what you need. We'll show you who's in your room, and how to start. The first conversation is free.",
  ways: {
    eyebrow: "Step 1 · Pick a way in",
    title: "Four ways in.",
    lead: "Start small or go all in. Every route gets a real conversation with the people doing the work.",
  },
  consult: {
    eyebrow: "Route B · Consulting",
    title: "Ask us anything.",
    lead: "A chat, a discussion, the right questions, or advice for a decision. Tell us a little, and the right founder gets back to you.",
    tipTitle: "Good to know",
    tip: 'Not sure what you need? That is a fine place to start. Pick "Not sure yet", and we will ask the right questions.',
    styles: ["A casual conversation", "Advice on one thing", "A proper discussion", "A long-term plan", "Not sure yet"],
  },
  room: {
    eyebrow: "Step 2 · For a service or ongoing support",
    title: "See who's in your room.",
    lead: "Tick what you need. Your room fills with the specialists who do it. Arun is always in your room as your point of contact, from the first call on.",
    note: "Arun is your point of contact throughout. One plan, one price, and a direct line to every one of them.",
    alwaysIn: "AR",
    highlight: ["AV", "VK"],
    defaults: [0, 1, 4],
  },
  talk: {
    eyebrow: "Step 3 · Talk to us",
    title: "Tell us your gap.",
    lead: "A few questions, and the right person from the team gets back to you.",
    basedIn: "Kerala, India",
    reach: "Clients across 8 countries",
    timing: ["This month", "This quarter", "Exploring"],
    heard: ["A friend", "Google", "Social media", "Other"],
  },
  next: {
    eyebrow: "What happens next",
    title: "No forms that vanish. Real people.",
    steps: [
      { title: "We get back to you", text: "The right person from the team reads your note and replies." },
      { title: "A short discovery", text: "What you do, what is missing, and how soon. A chat, not a pitch." },
      { title: "Your room and plan", text: "The specialists your brief needs, and the plan, in plain words." },
      { title: "One price, then we start", text: "One quote for your room. You work with the team directly." },
    ],
  },
  /** Indexes into the homepage FAQ, plus two from the What we do page, in this order. */
  faqs: [
    { home: 0 },
    { home: 1 },
    { home: 2 },
    { what: 0 },
    { home: 3 },
    { home: 4 },
    { what: 2 },
    { home: 6 },
  ] as ({ home: number } | { what: number })[],
};

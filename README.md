# between global: website

Next.js (App Router) rebuild of the between global homepage, made for SEO, smooth scrolling and motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Where things live

| What | Where |
| --- | --- |
| All homepage copy (team, services, projects, FAQ…) | `src/content/home.ts` |
| Contact details, WhatsApp number, social links, nav | `src/lib/site.ts` |
| Page sections | `src/components/sections/` |
| Illustrations (hero desk, AI phone, route icons) | `src/components/illustrations/` |
| Smooth scroll + reveal animations | `src/components/motion/` |
| Styles (tokens at the top) | `src/app/globals.css` |
| Logos and app icons | `public/brand/` |
| Original HTML design and logo source | `design-reference/` |

## Hero: "The Room"

The hero's 3D installation is drawn on a canvas in `src/components/hero/RoomInstallation.tsx`
(no 3D library). A rising double helix of light carries the eight specialists. Picking services on
the "Build your room" board (`src/components/hero/HeroRoom.tsx`) moves the matching specialists
onto an orbit around the core, the "e■e" app icon. Each chat message appears next to the specialist speaking, outside the ring, so it never covers anyone. Visitors can drag to turn it and
hover or tap a specialist to see who they are. "Send this room" opens WhatsApp with the selection.

Which specialists join for each service, and the chat lines, are set in `roomServices` and
`roomChat` in `src/content/home.ts`.

## The rest of the page

Each section has one idea of its own (styles in `src/app/sections.css`):

- **The gap**: each word pair starts far apart and slides together as you scroll (`GapPair`).
- **The collective**: pillar titles ink in as you read; the tally rolls like an odometer; a switch morphs one diagram between freelancer, agency and collective (`Compare`).
- **The team**: an index of names beside one frame; hovering a name swaps the portrait with a wipe of small squares (`TeamIndex`). Add photos as `public/team/<initials>.jpg` and set `photo: "/team/vk.jpg"` on each member in `src/content/home.ts`; until then a monogram portrait is drawn.
- **Beyond marketing**: on wide screens the section pins and scrolling travels sideways through the seven panels.
- **What we do**: two "doors" that open wider towards the pointer; the six services each have their own small animated mark that follows the pointer (`ServiceMotifs`).
- **Connections**: hovering a line in the list lights up those channels in the web.
- **AI search**: a live demo of the same question answered by SEO, AEO and GEO.
- **How we work**: a dial that turns one step per scroll (a timeline on phones).
- **Work**: an index where each project shows the faces of its room; campaigns get rotating stamps.
- **Routes**: four panels, the one you point at opens.
- **FAQ**: a chat; each answer is typed back as it scrolls in. All answers are in the HTML.
- **Contact**: one question at a time.
- **Cursor**: the logo square trails the pointer (mouse and trackpad only).

## Brand assets

- `public/brand/logo-light.png`: logo for dark backgrounds (header, footer, share image)
- `public/brand/logo-slate.png`: logo for light backgrounds
- `public/brand/logo-reversed.png`: the supplied reversed logo, on its navy background
- `public/brand/app-icon.png`, `icon-192.png`, `icon-512.png`: app icon sizes
- `src/app/icon.png`, `src/app/apple-icon.png`: browser tab and home-screen icons

`logo-slate.png`, `logo-light.png` and the icon sizes are generated from the originals by
`node scripts/brand-assets.mjs "$PWD"`. Run it again if the logo changes.

## Hosting on Vercel

No `vercel.json` is needed: Vercel detects Next.js and builds it as is.

1. Push this folder to a GitHub repository and import it in Vercel (or run `npx vercel` here).
2. In Project → Settings → Domains, add `betweenglobal.com` and `www.betweenglobal.com`, and set www to redirect to `betweenglobal.com`. That matches the canonical URL in `src/lib/site.ts`.
3. No environment variables are needed.

What is already set up for Vercel:

- **Preview deployments stay out of Google.** `src/app/robots.ts` blocks crawlers unless `VERCEL_ENV` is `production`.
- **Security and cache headers** are set in `next.config.ts`; logos in `/public/brand` are cached for a week.
- **Node version** is pinned in `package.json` (`engines`: 20.9 or newer, as Next.js 16 requires).
- **`.vercelignore`** leaves the design reference and scripts out of uploads made with the CLI.

The homepage, icons, sitemap and robots.txt are prerendered as static files. The Open Graph image is generated on demand and then cached.

## SEO

- Static prerendered HTML, real headings and links, `lang`, canonical URL
- Metadata, Open Graph and Twitter cards (`src/app/layout.tsx`), generated share image (`src/app/opengraph-image.tsx`)
- JSON-LD: Organization / ProfessionalService, WebSite and FAQPage (`src/lib/structuredData.ts`)
- `sitemap.xml`, `robots.txt`, web manifest, and `public/llms.txt` for AI crawlers
- FAQ answers stay in the HTML when collapsed

## To do

- Add the Facebook, Instagram and LinkedIn URLs in `src/lib/site.ts` (icons show once set).
- The Team, What we do, Work and Build your room pages from the old design are not built yet;
  nav links point to the homepage sections for now. Add new pages to `src/app/sitemap.ts`.

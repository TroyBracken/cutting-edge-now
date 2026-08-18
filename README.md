# The Cutting Edge Now — Website Redesign

A modern redesign of [cuttingedgenow.org](https://cuttingedgenow.org/) built with Next.js, TypeScript, and Tailwind CSS.

## Improvements over the current site

- **Cleaner design** — Professional navy/teal palette with clear typography and visual hierarchy
- **Readable copy** — Dense paragraphs rewritten into scannable sections
- **Mobile responsive** — Works on all screen sizes with a collapsible navigation menu
- **Structured pages** — Dedicated pages for About, Services, Government contracting, and Contact
- **Fixed content** — Manufacturing page restored with correct aerospace/marine content (the live site currently shows unrelated Greyline Vanpool content)
- **Government codes** — NAICS and PSC codes presented in clean, searchable tables
- **Contact form** — Simple form that opens the user's email client

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, services overview, credentials, and CTA |
| `/about` | Fred Adams bio, core values, and expertise areas |
| `/services` | Services overview with process steps |
| `/services/business` | Business & church consulting details |
| `/services/manufacturing` | Manufacturing process consulting |
| `/government` | CAGE, DUNS, NAICS, and PSC codes |
| `/contact` | Contact info and message form |

## Deployment

Deploy to [Vercel](https://vercel.com), Netlify, or any static host:

```bash
npm run build
npm start
```

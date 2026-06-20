# NorthBridge Consulting

Premium bilingual consulting company website built with Next.js App Router and Tailwind CSS.

## Pages

1. **Home** — Hero, stats, services preview, value proposition, CTA
2. **About Us** — Company story, mission, vision, core values
3. **Services** — Four advisory services with process overview
4. **Success Stories** — Case studies and client testimonials
5. **Contact** — Contact form (Formspree) and company details

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- TypeScript
- Tajawal (Arabic) + Inter (English) via `next/font`

## Getting Started

```bash
npm install
cp .env.example .env.local
# Add your Formspree endpoint to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact Form Setup

The contact form uses [`@formspree/react`](https://github.com/formspree/formspree-js/tree/master/packages/formspree-react).

1. Create a form at [Formspree](https://formspree.io)
2. Copy your form ID from the endpoint URL (e.g. `mkolwoby` from `https://formspree.io/f/mkolwoby`)
3. Set `NEXT_PUBLIC_FORMSPREE_FORM_ID` in `.env.local`

Example:

```
NEXT_PUBLIC_FORMSPREE_FORM_ID=mkolwoby
```

## Build

```bash
npm run build
npm start
```

## Design

- Dark premium theme (`#0B1120` / `#111827`)
- Single accent: `#14B8A6`
- Bilingual Arabic (primary) + English content throughout
- Fully responsive (320px–1920px)
- No external UI libraries

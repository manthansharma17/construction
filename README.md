# Construction Company Website

A marketing website for a construction company covering architecture, construction, interiors, renovation, extensions and prefab homes. Every page is built to turn visitors into estimate requests through a quote form, WhatsApp and click-to-call.

All text, numbers and images live in `src/data/`, so the site can be adapted for another company by editing those files. You don't need to change any components.

## Features

- Full-screen hero slideshow with pause/play and progress bars
- Logo loading screen with a wavefront reveal
- Scroll animations: headings slide up from a mask, highlights sweep in, and images wipe open
- Pages: Home, About, Services, Service detail, Projects, Project detail, Contact and Not found
- Quote form in a popup or on the page, with Indian phone number validation
- Before/after image slider and a photo lightbox
- Animated stat counters with Indian number formatting (lakh, crore)
- Per-page titles, descriptions and social previews, plus business details for Google (JSON-LD)
- Keyboard and screen-reader friendly, and respects "reduce motion"
- Lighthouse mobile scores of 90+ for performance and 100 for accessibility, best practices and SEO

## Tech stack

- [React 19](https://react.dev) and [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [lucide-react](https://lucide.dev) and [Simple Icons](https://simpleicons.org) for icons
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) font, self-hosted
- [Vitest](https://vitest.dev) and Testing Library for tests

## Getting started

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the test suite |

## Editing content

| File | Contents |
|---|---|
| `src/data/site.js` | Company name, phone, WhatsApp, email, address, hours, social links, hero slides, about text, process steps |
| `src/data/services.js` | The six services, their features and FAQs |
| `src/data/projects.js` | Projects, photos and before/after images |
| `src/data/stats.js` | Numbers in the stats band |
| `src/data/testimonials.js` | Client reviews |
| `src/data/faqs.js` | General FAQs |
| `src/data/partners.js` | Partner logos |
| `src/data/pages.js` | Page headings and intro text |

Photos are in `src/assets/images/` (WebP). Hero slides look best at 1920×1080 or larger.

## Project structure

```
src/
  components/
    layout/     Navbar, footer, loading screen, page transitions, meta tags
    sections/   Page sections (hero, stats, services, projects, FAQ, ...)
    ui/         Reusable building blocks (buttons, modal, reveal, form, ...)
  data/         All site content
  hooks/        useInView, useScrollDirection, useLockBody
  lib/          Helpers, icons, quote form context
  pages/        One file per route
  styles/       Tailwind theme tokens and keyframes
tests/          Tests, mirroring src/
```

## Deployment

The site is deployed on [Vercel](https://vercel.com). Every push to `main` triggers a new deploy.

`vercel.json` is already set up. It sends every URL to `index.html`, so links like `/services/interiors` work when opened directly. It also caches the hashed files in `/assets` for a year.

To deploy somewhere else, run `npm run build` and upload the `dist/` folder. The host must also send every URL to `index.html`. On Netlify, for example, add `public/_redirects` containing `/* /index.html 200`.

## Not done yet

- The quote form validates input but doesn't send it anywhere yet. Connect `submitLead()` in `src/lib/utils.js` to email, WhatsApp or a CRM.
- The company name, contact details, stats, testimonials and partner logos are placeholders.
- No sitemap yet. Add one once the real domain is set in `site.url`.

## Image credits

The placeholder photos are free-to-use images released under CC0. Their sources are listed in `src/assets/images/CREDITS.json`.

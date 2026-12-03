# Construction Company Marketing Site — Design

Date: 2026-12-03 · Status: approved direction, ready for planning

## Intent

A marketing site for a construction company ([Company Name], [City]) whose job is to turn visitors into quote/estimate leads via form, WhatsApp, and click-to-call. Services: Architecture, Construction, Interiors, Renovation, Extension, Prefab.

The site is also a reusable template: all content lives in `src/data/`, so it can be re-skinned for another client by swapping those files.

References:
- **limpid.co.in** — section flow and lead-gen focus.
- **adcoconstruct.com.au** — the calm, restrained look; the pinned hero with drifting geometric shapes; fade/slide reveals.
- **apexstructure.in** — the stats band and the font (DM Sans).

## Goals

- Every page pushes toward an estimate: sticky Get Estimate, WhatsApp, click-to-call, FinalCTA on every page.
- Feels more refined than Limpid: calmer motion, more whitespace, sharper type.
- Lighthouse 90+ on mobile. No layout shift.
- Content-driven: no copy, numbers, or image paths hard-coded in components.

## Non-goals

- No backend. The quote form validates and calls `submitLead()` in `src/lib/`, which only logs for now. Wiring it to email/WhatsApp/CRM is a later one-function change.
- No blog, no CMS, no Benefits section (Limpid's referral/discount/tax block). Each can be added later as data + one section.
- No UI kits, no page builders.

## Anti-goals

- Motion that feels busy or "template-y" — anything louder than ADCO's slow drift.
- Yellow text on light backgrounds (fails contrast).
- One-off duplicated markup in sections instead of `ui/` primitives.
- Mobile screen cluttered by stacked floating buttons.

## Constraints (from the developer)

- Vite + React (JS), Tailwind CSS v4 (`@theme` tokens in `src/styles/index.css`), React Router.
- Framer Motion only where CSS can't do it cleanly (page transitions, maybe lightbox). IntersectionObserver for reveals. Swiper only if a real carousel is needed. lucide-react icons.
- File structure exactly as specified in the brief (layout/, sections/, ui/, hooks/, data/, pages/, lib/, styles/).
- Code style: reusable components, minimal comments, consolidated code, inline Tailwind (no `@apply`).
- Work in steps with a check-in after each: (3) scaffold + tokens + `ui/` + layout → (4) Home section by section → (5) inner pages → performance/SEO polish.

## Approaches considered

1. **Limpid structure + ADCO restraint + Apex stats (chosen).** Keeps every lead-gen element; borrows ADCO's look and hero motion. Fits the goal (leads) and the "more refined" brief.
2. **Full ADCO-style editorial site.** Beautiful but ADCO has no lead capture at all — works against why the site exists.
3. **Straight Limpid clone with nicer styling.** Fast, but Limpid repeats content (vision/mission twice, duplicate service carousel) and wouldn't feel refined.

## Visual system

### Palette (`@theme` tokens)

| Token | Hex | Use |
|---|---|---|
| ink | #111111 | text, dark sections |
| graphite | #1E1E1E | cards on dark |
| stone | #6B6660 | muted text (≈5.3:1 on paper) |
| line | #E4DED4 | hairlines, input borders |
| paper | #F7F4EE | off-white sections |
| white | #FFFFFF | light sections |
| accent | #F5B800 | fills, highlights; hover #DDA600 |

Rule: accent is a fill (with ink text) or appears on dark only. Highlighted words in headings get a yellow marker bar behind them, not yellow text.

### Type

- **DM Sans** for everything, self-hosted via `@fontsource-variable/dm-sans`.
- Headings 600–700, slightly negative tracking. Eyebrows/stat labels: uppercase, wide tracking, small.
- Scale: display / h1 / h2 / h3 / body / small, fluid via `clamp()`. Body max ~65ch.

### Spacing & layout

- 8px scale only. `Container`: `max-w-7xl px-4 md:px-8` (brief said `px-5`, changed to stay on the 8px scale).
- `Section`: `py-20 md:py-28 lg:py-32`, plus a `tight` variant; `tone` prop: white / paper / ink.
- Sections separated by background, not borders.
- Motif: 2–3 large triangle SVGs (accent + ink) used in hero and sparingly in later sections.

## Motion

> **Change (user request, after Phase B):** the hero is now a full-screen photo slideshow — slides cover the whole first screen, crossfade every 6s with a slow 1.08→1 zoom, white text over a dark gradient, transparent white navbar on top. Slide progress bars + pause/play (WCAG 2.2.2); no auto-advance under reduced motion; pauses when the tab is hidden. The split text/photo layout and drifting hero triangles below are superseded. Slides in `data/site.js` → `hero.slides`; client photos should be ≥1920×1080.

- **Hero (ADCO-style):** full-viewport hero pinned behind the page on ≥1024px; the next section scrolls up over it ("curtain"). CSS only (`position: sticky`/fixed + stacking), off on mobile/tablet portrait and under reduced motion.
  - Headline split into lines, each slides up out of a mask on load.
  - Media (right side): photo scales 1.08 → 1 on load. Optional muted looping video set in `data/site.js`; loads after window load, poster = the photo.
  - Triangles drift/tilt on 20–30s CSS keyframe loops (small translate + 5–15° rotate).
- **Reveal:** opacity 0→1 + 24–40px translate (up/left/right), 600–700ms, `cubic-bezier(0.22,1,0.36,1)`, once. Stagger children 80–120ms.
- **CountUp:** 1.8s ease-out on view; supports decimals, `+` suffix, unit, Indian grouping (`en-IN`).
- **Navbar:** transparent over hero → solid + shadow after scroll; hides on scroll down, shows on scroll up.
- **Cards:** hover lift −4px + inner image zoom 1.05, 300ms.
- **Partners:** infinite CSS marquee, pause on hover, grayscale → color on hover.
- **Projects:** before/after slider + lightbox.
- **Routes:** quick fade/slide transition.
- Only transform/opacity animated. Everything respects `prefers-reduced-motion`.

## Home page order

| # | Section | Background | Notes |
|---|---|---|---|
| 1 | Hero | paper | pinned curtain hero, Get Estimate + WhatsApp, trust line |
| 2 | Stats | white | Apex-style band (below) |
| 3 | ValuePillars | paper | three pillars (Mission-driven, Reliable, Process-driven) |
| 4 | About | white | image + copy + "Our story" link |
| 5 | ServicesGrid | paper | six cards → ServiceDetail |
| 6 | Process | white | consultation → planning → design → estimate → approvals → build → inspection → handover |
| 7 | ProjectsGallery | paper | filter by service, before/after, lightbox; few large case-study cards |
| 8 | Partners | white | logo marquee strip |
| 9 | Comparison | ink | us vs typical builder: price, convenience, timelines, quality, warranty |
| 10 | TechShowcase | paper | scheduling, monitoring, tracking app, checklists |
| 11 | Testimonials | white | static data |
| 12 | FAQ | paper | accordion |
| 13 | FinalCTA | ink + accent | on every page |

### Stats band

- Six items: icon, number, unit, label, optional sub-label. `data/stats.js` item: `{ icon, value, decimals, suffix, unit, label, sublabel }`.
- Number at display size; unit smaller beside it, so all numbers sit on one baseline (fixes Apex's wrapping "118.3 Lakh+ sq. ft.").
- Icons in ink on a small accent square.
- Thin vertical dividers. 6 cols desktop, 3×2 tablet, 2×3 mobile; dividers only between items in the same row.

## Lead generation

- **Desktop:** sticky "Get Estimate" button + floating WhatsApp button.
- **Mobile:** one bottom bar — Call · WhatsApp · Get Estimate.
- Quote modal: name, phone (Indian 10-digit), city, service (from `services.js`), plot size, budget range; inline validation; success/error states; `submitLead(payload)`.
- Click-to-call in TopBar and Footer. Phone, WhatsApp number, and prefilled WhatsApp message in `data/site.js`.

## Pages

Home, About, Services, ServiceDetail (`/services/:slug`), Projects, ProjectDetail (`/projects/:slug`), Contact (form + map embed or address), NotFound. All route-split with `React.lazy`. All end with FinalCTA.

## Performance, SEO, accessibility

- Images: WebP, explicit width/height, `loading="lazy" decoding="async"`; hero image `fetchPriority="high"`. `LazySection` loads background images ~200px before view.
- Placeholder photos: free Unsplash construction photos converted to WebP, to be swapped for client photos.
- Per-page title/meta (small `useDocumentMeta` helper or equivalent, no heavy dependency), LocalBusiness JSON-LD from `site.js`, semantic headings, alt text.
- Keyboard-accessible menu, accordion, modal, lightbox (focus trap, Esc, return focus); visible focus rings.

## Left to the builder

- Exact copy for placeholder content (keep it plausible and Indian-market: ₹, lakh, sq. ft.).
- Which lucide icons map to which stat/service.
- Triangle SVG shapes and exact drift values within the stated ranges.
- Whether page transitions/lightbox need Framer Motion or CSS suffices.
- Contact page map: iframe embed vs static address block.

# Construction Company Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A lead-generating, content-driven marketing site for a construction company, built in four check-in phases.

**Architecture:** Vite SPA with React Router data router; route-level `React.lazy`. All copy, numbers and image imports live in `src/data/`; sections compose `src/components/ui/` primitives. Motion is CSS + IntersectionObserver, with the `motion` package (Framer Motion) only for route transitions.

**Tech Stack:** Node 24, Vite 7, React 19 (JS), Tailwind CSS v4 (`@tailwindcss/vite`), React Router 7, `motion`, lucide-react, `@fontsource-variable/dm-sans`, Vitest + @testing-library/react + jsdom.

**Spec:** `docs/superpowers/specs/2026-12-03-construction-site-design.md` — read it alongside this plan; values below are copied from it.

## Global Constraints

- File structure exactly as the brief: `src/{assets,components/{layout,sections,ui},hooks,data,pages,lib,styles}` + `App.jsx, main.jsx, router.jsx`. Only additions (flagged): `src/lib/quote.jsx` (quote modal context), `src/components/ui/BeforeAfter.jsx` (reused by gallery + ProjectDetail). Tests live in top-level `tests/`, mirroring `src/`.
- No hard-coded copy, numbers, phone numbers or image paths in components — everything from `src/data/`.
- Inline Tailwind classes only, no `@apply`. Minimal comments. No UI kits.
- Spacing on the 8px scale (Tailwind steps 2,4,6,8,10,12,16,20,24,28,32…). `Container`: `mx-auto max-w-7xl px-4 md:px-8`. `Section`: `py-20 md:py-28 lg:py-32`; tight: `py-12 md:py-16`.
- Palette tokens: ink #111111, graphite #1E1E1E, stone #6B6660, line #E4DED4, paper #F7F4EE, white #FFFFFF, accent #F5B800, accent-hover #DDA600. Accent never as text on white/paper.
- Font: DM Sans variable (self-hosted) for everything.
- Easing `cubic-bezier(0.22,1,0.36,1)`; reveal 650ms, translate 32px; stagger 100ms; CountUp 1800ms; card hover −4px / image 1.05 / 300ms.
- Animate only `transform`/`opacity`. Every animation off under `prefers-reduced-motion: reduce`.
- All images WebP with `width`/`height`; `loading="lazy" decoding="async"` except hero (`fetchPriority="high"`, eager).
- After each phase (A–D) stop and report to the user: what changed, how to view (`npm run dev` → URL). Do not start the next phase without their OK.

## Review Focus

1. **Phone input in real formats** — `+91 98765 43210`, `098765-43210`, `9876543210` all valid; 9 digits or starting 0–5 invalid. (Task 2 tests.)
2. **Reduced motion / no IntersectionObserver** — all Reveal content visible, CountUp shows final value immediately. (Task 5 tests.)
3. **Two overlays at once** (mobile menu open, then Get Estimate opens modal) — closing one must not unlock body scroll while the other is open. (Task 3 `useLockBody` test.)
4. **Unknown slug** at `/services/foo` or `/projects/foo` renders NotFound, not a crash. (Task 16/17 tests.)
5. **Decimal / Indian stats** — `197.73` ends at exactly `197.73`; `118300` renders `1,18,300`. (Task 2 + Task 5 tests.)

---

## Phase A — Scaffold, tokens, primitives, layout (user's step 3)

### Task 1: Project scaffold + design tokens

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `src/main.jsx`, `src/App.jsx`, `src/router.jsx`, `src/styles/index.css`, `tests/setup.js`, `tests/smoke.test.jsx`

- [ ] **Step 1:** `git init` in the project root. Scaffold with `npm create vite@latest . -- --template react` (accept into existing folder; keep `docs/`). Delete the template's `App.css`, `assets/react.svg`, demo markup.
- [ ] **Step 2:** Install: `npm i react-router motion lucide-react @fontsource-variable/dm-sans` and `npm i -D tailwindcss @tailwindcss/vite vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom`.
- [ ] **Step 3:** `vite.config.js`: plugins `react()`, `tailwindcss()`; `test: { environment: 'jsdom', setupFiles: './tests/setup.js', globals: true }`. `tests/setup.js` imports `@testing-library/jest-dom/vitest`. Add script `"test": "vitest run"`.
- [ ] **Step 4:** `src/styles/index.css`: `@import "tailwindcss";` then `@theme` with: the palette tokens as `--color-*`; `--font-sans: "DM Sans Variable", system-ui, sans-serif`; `--ease-out-expo: cubic-bezier(0.22,1,0.36,1)`; `--radius-card: 1rem`; `--shadow-card` and `--shadow-nav` (soft, low-opacity ink); fluid type tokens `--text-display: clamp(2.75rem, 1.6rem + 5vw, 6rem)`, `--text-h1: clamp(2.25rem, 1.5rem + 3.2vw, 4rem)`, `--text-h2: clamp(1.875rem, 1.4rem + 2vw, 3rem)`, `--text-h3: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)`, `--text-body: 1.0625rem`, `--text-small: 0.875rem` (each with a matching `--line-height`). Base layer: `body` ink on white, `antialiased`; `:focus-visible` 2px ink outline + 2px offset (accent ring on ink sections via `.on-dark`); a global `@media (prefers-reduced-motion: reduce)` that sets `animation-duration/transition-duration: 0.01ms` and `scroll-behavior: auto`. `main.jsx` imports `@fontsource-variable/dm-sans` and the CSS.
- [ ] **Step 5:** Smoke test `tests/smoke.test.jsx`: renders `<App />`, expects `document.body` to contain text "Home" (placeholder page). Run `npm test` → PASS. Run `npm run build` → succeeds.
- [ ] **Step 6:** Commit `chore: scaffold vite + tailwind v4 + tokens`.

### Task 2: `lib/utils.js` and `lib/motion.js`

**Files:** Create `src/lib/utils.js`, `src/lib/motion.js`, `tests/lib/utils.test.js`

**Interfaces — Produces:**
- `cn(...parts) → string` (joins truthy strings)
- `formatIndian(value: number, decimals = 0) → string` (`Intl.NumberFormat('en-IN', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})`)
- `telLink(phone: string) → 'tel:+91XXXXXXXXXX'`
- `waLink(number: string, message?: string) → 'https://wa.me/91XXXXXXXXXX?text=…'` (encodeURIComponent; omit `?text` when no message)
- `normalizePhone(input: string) → string | null` — strip non-digits, drop leading `91` (when 12 digits) or `0` (when 11), return 10 digits if matches `/^[6-9]\d{9}$/`, else `null`
- `validateLead(values) → { [field]: string }` — fields `name` (≥2 chars), `phone` (normalizePhone non-null), `city` (required), `service` (required), `plotSize` (optional; if present a positive number), `budget` (required). Empty object = valid.
- `submitLead(payload) → Promise<{ ok: true }>` — `console.info('lead', payload)`, resolve after 600ms.
- `motion.js`: `EASE = [0.22, 1, 0.36, 1]`, `DURATION = { reveal: 0.65, page: 0.35, fast: 0.3 }`, `STAGGER = 0.1`, `pageVariants` (`initial {opacity:0,y:8}`, `animate {opacity:1,y:0}`, `exit {opacity:0,y:-8}`).

- [ ] **Step 1: Failing tests**

```js
expect(formatIndian(118300)).toBe('1,18,300')
expect(formatIndian(197.73, 2)).toBe('197.73')
expect(normalizePhone('+91 98765 43210')).toBe('9876543210')
expect(normalizePhone('098765-43210')).toBe('9876543210')
expect(normalizePhone('987654321')).toBeNull()
expect(normalizePhone('5876543210')).toBeNull()
expect(waLink('9876543210', 'Hi there')).toBe('https://wa.me/919876543210?text=Hi%20there')
expect(telLink('98765 43210')).toBe('tel:+919876543210')
expect(validateLead({ name: 'A', phone: '123', city: '', service: '', budget: '' }))
  .toEqual(expect.objectContaining({ name: expect.any(String), phone: expect.any(String), city: expect.any(String), service: expect.any(String), budget: expect.any(String) }))
expect(validateLead({ name: 'Ravi', phone: '9876543210', city: 'Indore', service: 'construction', budget: '50-75L', plotSize: '' })).toEqual({})
expect(validateLead({ name: 'Ravi', phone: '9876543210', city: 'Indore', service: 'construction', budget: '50-75L', plotSize: '-5' })).toHaveProperty('plotSize')
```

- [ ] **Step 2:** `npm test -- tests/lib` → FAIL (module not found).
- [ ] **Step 3:** Implement the signatures above.
- [ ] **Step 4:** `npm test -- tests/lib` → PASS.
- [ ] **Step 5:** Commit `feat: utils, lead validation, motion constants`.

### Task 3: Hooks

**Files:** Create `src/hooks/useInView.js`, `src/hooks/useScrollDirection.js`, `src/hooks/useLockBody.js`, `tests/hooks/*.test.jsx`

**Interfaces — Produces:**
- `useInView({ rootMargin = '0px 0px -10% 0px', threshold = 0.15, once = true } = {}) → [ref, inView: boolean]`. If `IntersectionObserver` is undefined, `inView` is `true` immediately.
- `useScrollDirection({ threshold = 8 } = {}) → { direction: 'up' | 'down', scrolled: boolean }` — `scrolled` when `scrollY > 16`; rAF-throttled passive listener; direction only changes when delta > threshold.
- `useLockBody(locked: boolean)` — module-level counter; sets `document.body.style.overflow = 'hidden'` while counter > 0, restores when 0.

- [ ] **Step 1: Failing tests:** (a) `useInView` with `window.IntersectionObserver` deleted → `inView === true`. (b) Two components calling `useLockBody(true)`; unmount one → body overflow still `hidden`; unmount both → `''`. (c) `useScrollDirection`: set `window.scrollY = 100`, dispatch scroll, flush rAF → `{direction:'down', scrolled:true}`; then `scrollY = 50` → `direction:'up'`.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implement. **Step 4:** Run → PASS.
- [ ] **Step 5:** Commit `feat: inView, scrollDirection, lockBody hooks`.

### Task 4: Static UI primitives

**Files:** Create `src/components/ui/{Container,Section,SectionHeading,Button,Card,LazyImage,LazySection}.jsx`, `tests/ui/static.test.jsx`

**Interfaces — Produces:**
- `Container({ as='div', className, children })`
- `Section({ id, tone='white'|'paper'|'ink', tight=false, className, children })` — wraps `Container`; `ink` adds `bg-ink text-white on-dark`.
- `SectionHeading({ eyebrow, title, highlight, intro, align='left'|'center', as='h2' })` — if `highlight` is a substring of `title`, wrap it in `<mark>` styled as accent bar behind text (`bg-[linear-gradient(transparent_60%,var(--color-accent)_60%)]` or equivalent, text stays ink/white). Gaps: eyebrow→title `mt-4`, title→intro `mt-6`; intro `max-w-[65ch]`.
- `Button({ to, href, onClick, variant='primary'|'dark'|'outline'|'ghost', size='md'|'lg', icon: LucideIcon, iconPosition='right', className, children, ...rest })` — renders `<Link>` when `to`, `<a>` when `href` (adds `target=_blank rel=noopener` when external `http`), else `<button type="button">`. primary = accent bg + ink text.
- `Card({ as='article', to, className, children })` — `group` hover lift `-translate-y-1` (4px), shadow-card, 300ms, ease-out-expo.
- `LazyImage({ src, width, height, alt, priority=false, className, imgClassName, zoomOnHover=false })` — wrapper `overflow-hidden`; `priority` → `loading="eager" fetchPriority="high"`, else lazy/async; zoom → `group-hover:scale-105`.
- `LazySection({ bg, as='section', className, children, rootMargin='200px' })` — sets `background-image` only once in view (uses `useInView({ rootMargin })`).

- [ ] **Step 1: Failing tests:** Button with `to="/x"` renders `a[href="/x"]`; with `href="https://wa.me/1"` has `target="_blank"`; with neither renders `button[type=button]`. SectionHeading `title="Our Work Speaks" highlight="Work"` renders `mark` with text `Work` inside an `h2`. LazyImage `priority` has `fetchpriority="high"` and no `loading="lazy"`; default has `loading="lazy"` and `decoding="async"`.
- [ ] **Step 2–4:** Run FAIL → implement → PASS.
- [ ] **Step 5:** Commit `feat: static ui primitives`.

### Task 5: Motion primitives — Reveal, CountUp, Marquee

**Files:** Create `src/components/ui/{Reveal,CountUp,Marquee}.jsx`, add `@keyframes marquee` to `index.css`, `tests/ui/motion.test.jsx`

**Interfaces — Produces:**
- `Reveal({ as='div', direction='up'|'left'|'right'|'none', delay=0, stagger=false, className, children })` — CSS transition on opacity/transform (32px), 650ms, ease-out-expo; toggles via `useInView`. `stagger` → each direct child gets `transition-delay: delay + i*100ms` (wrap children with `Children.map`). Reduced motion (`matchMedia('(prefers-reduced-motion: reduce)')`) → render visible with no transform.
- `CountUp({ value: number, decimals=0, duration=1800, className })` — on in-view, rAF ease-out cubic from 0 to value, rendered via `formatIndian`; final frame sets exact `value`. Reduced motion or no IO → final value immediately. Wrap number in `aria-hidden` span plus `sr-only` span with final value.
- `Marquee({ speed=40 /*s per loop*/, className, children })` — duplicates children (second copy `aria-hidden`), CSS `animation: marquee var(--speed) linear infinite`, `hover:[animation-play-state:paused]`, stops under reduced motion.

- [ ] **Step 1: Failing tests:** (a) with IO undefined, `<Reveal><p>Hi</p></Reveal>` → wrapper has no `opacity-0` class (visible). (b) with `matchMedia` mocked to reduce, `<CountUp value={197.73} decimals={2} />` → text `197.73`. (c) `<CountUp value={118300} />` under reduced motion → `1,18,300`. (d) Marquee renders children twice, second group `aria-hidden="true"`.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5:** Commit `feat: reveal, countup, marquee`.

### Task 6: Interactive primitives — Accordion, Modal, Lightbox

**Files:** Create `src/components/ui/{Accordion,Modal,Lightbox}.jsx`, `tests/ui/interactive.test.jsx`

**Interfaces — Produces:**
- `Accordion({ items: [{ q, a }], defaultOpen = -1 })` — buttons with `aria-expanded`, `aria-controls`; panel opens with CSS `grid-template-rows: 0fr → 1fr` + opacity, 300ms — the one deliberate exception to transform/opacity-only, because a height reveal can't be done with transforms without clipping text. One open at a time.
- `Modal({ open, onClose, title, children, labelledBy })` — portal to `document.body`; `role="dialog" aria-modal="true"`; Esc + backdrop click close; focus trap (Tab cycles), initial focus first focusable, returns focus to opener on close; `useLockBody(open)`; fade/scale-in 300ms.
- `Lightbox({ images: [{src,width,height,alt}], index: number|null, onClose, onIndex })` — built on Modal; ← → keys and buttons; counter "3 / 12".

- [ ] **Step 1: Failing tests:** Accordion: clicking question 1 sets `aria-expanded="true"`, clicking question 2 closes 1. Modal: open → `getByRole('dialog')`; Esc → `onClose` called; after close (rerender `open=false`) focus returns to the trigger button. Lightbox: ArrowRight calls `onIndex(1)` from index 0; ArrowLeft from 0 calls `onIndex(images.length-1)`.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5:** Commit `feat: accordion, modal, lightbox`.

### Task 7: Quote form + quote context

**Files:** Create `src/components/ui/QuoteForm.jsx`, `src/lib/quote.jsx`, `tests/ui/QuoteForm.test.jsx`

**Interfaces:**
- Consumes: `validateLead`, `submitLead`, `normalizePhone` (Task 2); `Modal` (Task 6); `services` from `data/services.js` (`[{ slug, title }]`), `budgets` and `cities` hints from `data/site.js`.
- Produces: `QuoteProvider({ children })` renders children + the quote `Modal` containing `QuoteForm`; `useQuote() → { open(serviceSlug?), close() }`. `QuoteForm({ defaultService, onSuccess })`.

Form fields: name, phone (`inputMode="tel"`), city, service `<select>`, plot size (sq. ft., number), budget `<select>` (options from `site.budgets`, e.g. `Under ₹25L`, `₹25–50L`, `₹50L–1Cr`, `₹1Cr+`). Errors shown on blur and on submit, `aria-invalid` + `aria-describedby`. Submit → button "Sending…" disabled → success panel ("Thanks, {name}. We'll call you within 24 hours.") with WhatsApp follow-up link; on rejection → error message, form kept.

- [ ] **Step 1: Failing tests:** submitting empty form shows 5 error messages and does not call `submitLead` (mock module). Valid input with phone `+91 98765 43210` calls `submitLead` with `phone: '9876543210'` and then shows text matching `/Thanks, Ravi/`. `useQuote().open('interiors')` opens dialog with service select value `interiors`.
- [ ] **Step 2–4:** FAIL → implement → PASS.
- [ ] **Step 5:** Commit `feat: quote form and modal context`.

### Task 8: Layout shell, routing, base data

**Files:**
- Create: `src/components/layout/{TopBar,Navbar,MobileMenu,Footer,StickyCTA,PageTransition}.jsx`, `src/data/{site,nav,services}.js` (services: six entries `{ slug, title, tagline, summary, icon }` from Limpid's taglines; images added in Task 9), `src/pages/{Home,About,Services,ServiceDetail,Projects,ProjectDetail,Contact,NotFound}.jsx` (placeholders: an h1 + `FinalCTA` placeholder slot), `tests/layout/layout.test.jsx`
- Modify: `src/App.jsx`, `src/router.jsx`, `src/main.jsx`

**Interfaces:**
- `data/site.js` exports `site = { name, city, url, tagline, phone, phoneDisplay, whatsapp, whatsappMessage, email, address: { street, locality, city, region, postalCode, country: 'IN' }, hours, social: [{ label, href, icon }], budgets: [...], hero: {...} }` plus named exports filled in Phase B: `pillars, about, process, comparison, tech`.
- `data/nav.js`: `nav = [{ label, to, children?: [{ label, to }] }]` — Home, About, Services (children from services), Projects, Contact.
- `router.jsx`: `createBrowserRouter` with root element `App` (layout) and lazy children: `/`, `/about`, `/services`, `/services/:slug`, `/projects`, `/projects/:slug`, `/contact`, `*`.
- `App.jsx`: `QuoteProvider` > `TopBar`, `Navbar`, `<main>` with `PageTransition` (AnimatePresence `mode="wait"` keyed by `pathname`, `pageVariants`, wraps `useOutlet()` in `Suspense` with a min-height blank fallback), `Footer`, `StickyCTA`. Scroll to top on pathname change.
- `Navbar`: `overHero = pathname === '/'`; transparent + white text when `overHero && !scrolled`, else white bg + `shadow-nav`; `translate-y-[-100%]` when `direction==='down' && scrolled` and menu closed; 300ms transform transition. Desktop: links + Services dropdown (opens on hover and on focus/Enter, closes on Esc) + "Get Estimate" button (`useQuote().open()`). Mobile: hamburger → `MobileMenu`.
- `MobileMenu`: full-screen panel, `useLockBody`, focus trap, Esc closes, closes on route change.
- `TopBar` (hidden < md): phone (tel link), email, hours. `Footer` (ink): logo/name, short tagline, services links, company links, address, tel, WhatsApp, social, ©year.
- `StickyCTA`: ≥ md — bottom-right floating WhatsApp circle + "Get Estimate" pill, appear after `scrolled`; < md — fixed bottom bar of three equal buttons Call · WhatsApp · Get Estimate, with `pb-[env(safe-area-inset-bottom)]`; page gets bottom padding equal to bar height on mobile.

- [ ] **Step 1: Failing tests:** render router with `createMemoryRouter` at `/does-not-exist` → NotFound heading. At `/` → nav contains links "About", "Projects", "Contact" and a tel link with `site.phone`. Clicking "Get Estimate" opens dialog.
- [ ] **Step 2–4:** FAIL → implement → PASS. `npm run build` passes.
- [ ] **Step 5:** Manual check `npm run dev`: navbar hide/show on scroll, mobile menu keyboard, bottom bar on narrow viewport, route fade.
- [ ] **Step 6:** Commit `feat: layout shell, routing, quote modal wiring`.

**▶ CHECK-IN A:** Report to user (what's built, `npm run dev` → `http://localhost:5173`, what to click). Wait for OK.

---

## Phase B — Home page

### Task 9: Placeholder images + full data

**Files:** Create `src/assets/images/*.webp`, `src/assets/partners/*.svg`, `src/assets/shapes/triangle-{1,2,3}.svg`; fill `src/data/{site,services,stats,projects,faqs,testimonials,partners}.js`

- [ ] **Step 1:** Download ~18 construction/home/interior photos from Unsplash (free licence) as WebP at fixed sizes via the imgix URL params `?w=1600&h=1067&fit=crop&fm=webp&q=72` (landscape) and `?w=1200&h=1500&fit=crop&fm=webp&q=72` (portrait), into `src/assets/images/`. Two pairs must work as before/after (e.g., bare plot / finished house; old room / renovated room). If downloads fail, generate flat-colour SVG placeholders at the same dimensions and note it to the user.
- [ ] **Step 2:** Partner logos: 10 neutral SVG wordmarks ("Brand 1"…) — clearly placeholders.
- [ ] **Step 3:** Data, imported images as `{ src, width, height, alt }` objects:
  - `stats.js`: 6 items — `{icon:'Building2', value:49, suffix:'+', label:'Projects completed'}`, `{icon:'Sparkles', value:18, suffix:'+', label:'Ongoing projects'}`, `{icon:'Clock', value:18, suffix:'+', label:'Years of experience'}`, `{icon:'MapPin', value:31, suffix:'+', unit:'Cities', label:'Cities covered', sublabel:'over 11 states'}`, `{icon:'Construction', value:197.73, decimals:2, suffix:'+', unit:'km', label:'Road infrastructure'}`, `{icon:'Trophy', value:118.3, decimals:1, suffix:'+', unit:'Lakh sq. ft.', label:'Building construction'}` (placeholder numbers).
  - `site.js` named exports: `pillars` (3: Mission-driven / Reliable / Process-driven, each `{icon,title,text}`), `about` (`{eyebrow,title,highlight,body:[…],image,cta}`), `process` (8 steps `{title,text}`), `comparison` (`{ us:'[Company Name]', them:'Typical builder', rows:[{topic:'Price',us,them},…Convenience,Timelines,Quality,Warranty]}`), `tech` (4: Project scheduling, Schedule monitoring, Project tracking app, Quality checklists `{icon,title,text}`), `hero` (`{eyebrow, lines:['We build','homes that','outlast us'], highlight:'outlast', sub, image, video:null, trust:'130+ families · 400+ quality checks · 1.5-yr defect warranty'}`).
  - `services.js`: add `image`, `features: [4 strings]`, `faqs` subset ids.
  - `projects.js`: 8 projects `{ slug, title, service, location, year, area, summary, cover, gallery:[…], before?, after? }` covering all six services.
  - `faqs.js` 6, `testimonials.js` 5 `{ quote, name, role, location, rating }`, `partners.js` 10 `{ name, logo }`.
- [ ] **Step 4:** `tests/data/data.test.js`: every `services[].slug` unique; every `projects[].service` exists in services; every image object has numeric `width` and `height`. Run → PASS.
- [ ] **Step 5:** Commit `feat: placeholder content and images`.

### Task 10: Hero (curtain)

**Files:** Create `src/components/sections/Hero.jsx`; add hero keyframes to `index.css`; modify `src/pages/Home.jsx`

- Layout per spec sketch: paper background, `min-h-svh`, two columns ≥ lg (text left, media right ~45%), stacked below.
- Curtain: Hero is `lg:sticky lg:top-0 lg:h-svh z-0`; Home wraps the rest in `<div className="relative z-10 bg-white">`. Off below lg and under reduced motion (`motion-reduce:static`).
- Headline: each `hero.lines` entry in `<span class="block overflow-hidden"><span class="block animate-[line-up_900ms_var(--ease-out-expo)_both]" style="animation-delay: i*120ms">`; `@keyframes line-up { from { transform: translateY(105%) } }`. Word equal to `highlight` gets the accent marker bar. `h1` remains a single element with full text for SR.
- Media: `LazyImage priority` with `animate-[settle_1400ms_var(--ease-out-expo)_both]`, `@keyframes settle { from { transform: scale(1.08) } }`. If `hero.video`, render `<video muted loop playsInline poster>` whose `src` is set after `window.load`.
- Shapes: 3 absolutely positioned triangle SVGs (accent, ink, accent/40%), `aria-hidden`, keyframes `drift-1/2/3` over 22s/26s/30s, translate ≤ 48px, rotate 5–15°. `motion-reduce:animate-none`.
- CTAs: `Button primary lg` "Get Estimate" → `useQuote().open()`; `Button outline lg` with WhatsApp icon → `waLink`. Trust line below in `text-small text-stone`.
- [ ] **Step 1:** Test: Home renders `h1` containing all `hero.lines` text; "Get Estimate" opens dialog. FAIL → implement → PASS.
- [ ] **Step 2:** Manual: curtain at ≥1024px, normal scroll on mobile, no CLS (DevTools Performance → Layout Shift = 0).
- [ ] **Step 3:** Commit `feat: hero`.

### Task 11: Stats, ValuePillars, About

**Files:** Create `src/components/sections/{Stats,ValuePillars,About}.jsx`; modify `Home.jsx`

- `Stats`: Section white tight. Grid `grid-cols-2 md:grid-cols-3 lg:grid-cols-6`. Item: icon (lucide by name via a small map) in `size-12 bg-accent rounded-lg` ink icon; number row `flex items-baseline gap-1`: `CountUp` + suffix at `text-h1 font-semibold tracking-tight`, `unit` at `text-h3 font-medium` beside it; label `uppercase tracking-[0.16em] text-small text-stone mt-3`; sublabel above label in `text-small`. Dividers: `border-line` left border on items except first of each row — use per-breakpoint `nth-child` utilities (`[&:not(:nth-child(2n+1))]:border-l md:[&:not(:nth-child(2n+1))]:border-l-0 md:[&:not(:nth-child(3n+1))]:border-l lg:…`). Items wrapped in `Reveal stagger`.
- `ValuePillars`: paper; SectionHeading + 3 Cards (icon, title, text) Reveal stagger.
- `About`: white; image left (LazyImage, portrait) + copy right; reveal left/right; Button "Our story" → `/about`.
- [ ] **Step 1:** Test: Stats renders 6 items and, under reduced motion, text `197.73` and `118.3`. FAIL → implement → PASS.
- [ ] **Step 2:** Manual: numbers share one baseline at all three breakpoints; dividers only within rows.
- [ ] **Step 3:** Commit `feat: stats, pillars, about`.

### Task 12: ServicesGrid, Process

**Files:** Create `src/components/sections/{ServicesGrid,Process}.jsx`

- `ServicesGrid`: paper; 3×2 grid (1 col mobile, 2 md, 3 lg) of `Card to={/services/slug}` with `LazyImage zoomOnHover`, title, tagline, "Learn more" arrow. Exports `ServicesGrid({ limit })` for reuse on Services page.
- `Process`: white; 8 steps as numbered list (`ol`) — horizontal 4×2 on lg with step numbers `01…08` in accent bar style, vertical timeline on mobile. Reveal stagger.
- [ ] **Step 1:** Test: ServicesGrid renders 6 links to `/services/<slug>`; Process renders an `ol` with 8 `li`. FAIL → implement → PASS.
- [ ] **Step 2:** Commit `feat: services grid, process`.

### Task 13: ProjectsGallery + BeforeAfter

**Files:** Create `src/components/sections/ProjectsGallery.jsx`, `src/components/ui/BeforeAfter.jsx`

- `BeforeAfter({ before, after, alt })`: both images stacked; `after` clipped with `clip-path: inset(0 0 0 X%)` driven by a native `<input type="range">` (accessible by keyboard, `aria-label="Before and after comparison"`) overlaid; handle line + knob. Pointer drag via the range input itself.
- `ProjectsGallery({ limit = 6, showFilter = true })`: white; filter chips (All + services present in projects; `aria-pressed`); grid of large case-study Cards (cover, service eyebrow, title, location · area) — clicking image opens `Lightbox` over that project's gallery; title links to `/projects/:slug`. First project with `before/after` shown as a featured BeforeAfter above the grid. "View all projects" Button → `/projects`.
- [ ] **Step 1:** Tests: selecting filter "Interiors" shows only interiors projects; BeforeAfter range `change` to 30 sets after-layer style `clip-path` containing `30%`. FAIL → implement → PASS.
- [ ] **Step 2:** Commit `feat: projects gallery, before/after`.

### Task 14: Partners, Comparison, TechShowcase

**Files:** Create `src/components/sections/{Partners,Comparison,TechShowcase}.jsx`

- `Partners`: white tight; eyebrow "Trusted brands we build with"; `Marquee` of logos `h-10 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition`.
- `Comparison`: ink; SectionHeading (on dark); semantic `<table>` with `<caption class="sr-only">`, columns Topic / us / them; "us" column cells with accent Check icon, "them" with stone X icon; on mobile each row becomes a stacked card (table stays semantic: use `block md:table-*` utilities). CTA "Talk to our team" → tel link.
- `TechShowcase`: paper; 4 cards (icon, title, text) in 2×2 / 4-col; optional screenshot image slot if present in data.
- [ ] **Step 1:** Test: Comparison renders a `table` with 5 body rows. FAIL → implement → PASS.
- [ ] **Step 2:** Commit `feat: partners, comparison, tech`.

### Task 15: Testimonials, FAQ, FinalCTA

**Files:** Create `src/components/sections/{Testimonials,FAQ,FinalCTA}.jsx`; complete `Home.jsx` in spec order; add `FinalCTA` to every page

- `Testimonials`: white; 3-column grid on lg (first quote large, spanning), stars via lucide `Star` with `aria-label="Rated 5 out of 5"`. No carousel (so no Swiper).
- `FAQ({ items = faqs, title })`: paper; two-column on lg (heading + "Still have questions?" call link left, `Accordion` right). Emits `FAQPage` JSON-LD `<script type="application/ld+json">`.
- `FinalCTA`: ink with accent triangle shape; headline "Ready to build?" style copy from `site.finalCta`; Get Estimate (primary) + WhatsApp + phone.
- [ ] **Step 1:** Tests: FAQ renders all faq questions as buttons and a `script[type="application/ld+json"]` whose JSON `@type` is `FAQPage`. Home renders all 13 sections in order (query section `aria-labelledby` headings in sequence). FAIL → implement → PASS.
- [ ] **Step 2:** Manual full-page pass at 375px, 768px, 1280px; check alternating backgrounds match the spec table.
- [ ] **Step 3:** Commit `feat: testimonials, faq, final cta; home complete`.

**▶ CHECK-IN B:** Report to user; wait for OK.

---

## Phase C — Inner pages

### Task 16: About, Services, ServiceDetail

**Files:** Modify `src/pages/{About,Services,ServiceDetail}.jsx`; add `PageHeader` usage via `SectionHeading` (no new primitive — a compact paper Section with eyebrow/title/intro)

- About: page header, About section, Stats, ValuePillars, Process, Partners, FinalCTA.
- Services: header, `ServicesGrid`, Comparison, FAQ, FinalCTA.
- ServiceDetail: find by `useParams().slug`; unknown → render `<NotFound />`. Header with service image, features list, related projects (`ProjectsGallery` filtered via prop `service`), service FAQs, "Get estimate for {title}" → `useQuote().open(slug)`, FinalCTA.
- [ ] **Step 1:** Tests: `/services/interiors` shows h1 "Interiors" and its CTA opens dialog with service `interiors`; `/services/foo` shows NotFound heading. FAIL → implement → PASS.
- [ ] **Step 2:** Commit `feat: about and services pages`.

### Task 17: Projects, ProjectDetail, Contact, NotFound

**Files:** Modify `src/pages/{Projects,ProjectDetail,Contact,NotFound}.jsx`

- Projects: header, `ProjectsGallery limit={Infinity}`, FinalCTA.
- ProjectDetail: unknown slug → NotFound; cover hero, facts row (service, location, year, area), summary, BeforeAfter if present, gallery grid → Lightbox, "Next project" link, FinalCTA.
- Contact: two columns — inline `QuoteForm` (not modal) + contact details (tel, WhatsApp, email, address, hours) and a lazy Google Maps `iframe` (`loading="lazy"`, `title`) built from `site.address`.
- NotFound: friendly message, links Home / Services / Contact.
- [ ] **Step 1:** Tests: `/projects/<first slug>` shows its title; `/projects/foo` → NotFound; `/contact` renders a form with a phone field. FAIL → implement → PASS.
- [ ] **Step 2:** Commit `feat: projects, contact, not found pages`.

**▶ CHECK-IN C:** Report to user; wait for OK.

---

## Phase D — SEO, performance, accessibility polish

### Task 18: Meta, JSON-LD, performance and a11y pass

**Files:** Modify pages; `index.html`; `public/robots.txt`, `public/favicon.svg`

- Per-page `<title>` and `<meta name="description">` rendered directly in each page component (React 19 hoists them to `<head>` — no helper library). Title format `"{Page} · {site.name}"`; Home uses `"{site.name} — {site.tagline}, {site.city}"`. Add OG title/description/image.
- `LocalBusiness` (`GeneralContractor`) JSON-LD in `App.jsx` from `site` (name, url, telephone, address, areaServed city, openingHours, sameAs from social).
- `index.html`: `lang="en-IN"`, preload the DM Sans woff2 used above the fold, `theme-color` ink.
- Perf: `npm run build && npx vite preview`; run Lighthouse (mobile) on `/`, `/services/construction`, `/projects`. Fix to ≥ 90 performance, ≥ 95 a11y/SEO/best practices. Typical fixes: shrink images, defer video, check chunk sizes.
- A11y: keyboard-only pass (Tab through nav, dropdown, mobile menu, modal, accordion, lightbox, before/after); verify visible focus everywhere; heading order one h1 per page.
- Note in the handoff: SPA hosts need a fallback to `index.html` for deep links (Netlify `_redirects` / Vercel rewrite) — ask the user's host before adding a config file.
- [ ] **Step 1:** Test: rendering `/about` sets `document.title` to `About · {site.name}`; App renders a `script[type="application/ld+json"]` with `@type` `GeneralContractor`. FAIL → implement → PASS.
- [ ] **Step 2:** Lighthouse scores recorded in the check-in message.
- [ ] **Step 3:** Commit `chore: seo, performance, accessibility polish`.

**▶ CHECK-IN D:** Report scores and remaining items (form backend, real content/images, hosting config).

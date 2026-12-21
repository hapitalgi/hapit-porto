# PHASE 01 — VISUAL AUDIT & DESIGN DISCOVERY
## Hafids Portfolio (`D:\costemer\hapit-porto`)

**Audit type:** Static source-code audit (read-only)  
**Date:** 2026-12-20  
**Scope audited:** `src/`, `public/aset/`, `package.json`, `vite.config.js`, `vercel.json`, `index.html`

> **Audit note (important):** This report is based on inspection of the actual source code and asset folders. No existing application files were modified. No dependencies were installed. No external messages/forms were submitted. No dev server/browser runtime was launched during this audit, so runtime behavior is classified as **Inspected (code-level)** unless clearly verifiable from static structure; anything that depends on real browser/device rendering is marked **Unverified (requires runtime check)**.

---

## 1. Executive Summary

The project is a single-page personal portfolio built with React 19 + Vite 8 + Tailwind CSS v4 + Framer Motion. The content is well-structured around a clear personal identity (Muhammad Hafids Alghifahri, TKJT / networking / Linux / cybersecurity) and already includes useful features: bilingual EN/ID content, section-based navigation, animated reveals, certificate modal, gallery lightbox, and downloadable CV.

**Overall status:** functional MVP with a clean base, but visually and technically still in a "good starter" state rather than a premium personal brand site.

**Key strengths**
- Clear information architecture and complete portfolio sections.
- Consistent warm cream + cyan/teal base direction already present in theme tokens.
- Bilingual content system (`LanguageContext` + `en/id` translations) is simple and workable.
- Framer Motion is used consistently for entrance/reveal animations.
- Asset structure is organized (`public/aset`, `public/aset/Galeri`, `public/aset/CV`).

**Key issues (highest impact)**
- **Visual identity is not yet distinctive/premium:** sections mostly follow the same card pattern; Projects/Statistics feel generic.
- **Theme token inconsistency:** several components use hardcoded colors (`text-gray-400`, `bg-[#f1f3f6]`, `text-gray-500`) instead of the defined theme tokens.
- **Projects section has functional/content gaps:** "Live Demo" button has no destination/action; project visuals are placeholder color blocks with emoji icons (no screenshots/links).
- **Contact form is UI-only:** it shows "Message Sent!" without actually sending data (no backend/mail integration).
- **Sticky-nav anchor offset is missing:** sections have no `scroll-margin-top`, so anchored headings can be partially hidden behind the fixed navbar.
- **Unused/dead code and small leaks:** `CursorGlow`, `NetworkNodes`, `ParticleBackground`, `ScrollProgress` are unused; canvas/cursor components contain event-listener/resize handling issues.

**Recommended next phase focus (design):** establish a stronger design system (type scale, spacing rhythm, section variants, surface hierarchy), redesign Hero + Projects + Contact for stronger identity/conversion, and unify all colors/components to tokens while preserving the warm cream/cyan direction.

---

## 2. Existing Project Architecture

### 2.1 Stack (from `package.json`)
- `react` ^19.2.7, `react-dom` ^19.2.7
- `vite` ^8.1.1, `@vitejs/plugin-react` ^6.0.3
- `tailwindcss` ^4.3.3, `@tailwindcss/vite` ^4.3.3
- `framer-motion` ^12.42.2
- `lucide-react` ^1.25.0
- `react-router-dom` ^7.18.1
- Dev: `oxlint`, `sharp`, `@types/react*`
- Scripts: `dev`, `build`, `lint` (`oxlint`), `preview`

### 2.2 Folder / file map (inspected)
- `src/main.jsx` — app bootstrap; wraps `<App />` with `StrictMode` + `BrowserRouter`; imports `index.css`.
- `src/App.jsx` — top-level composition; owns loading state (`2200ms` timeout), renders `LoadingScreen` (AnimatePresence) and main sections in order.
- `src/index.css` — Tailwind v4 import, `@theme` tokens, base styles, `.card` component, utility-like classes (`.accent-*`, `.section-padding`), keyframes.
- `src/context/LanguageContext.jsx` — EN/ID state, `toggleLang`, `t(path)` lookup.
- `src/translations/en.js`, `src/translations/id.js` — all UI/content strings.
- `src/hooks/useScrollReveal.js` — IntersectionObserver one-time reveal.
- `src/hooks/useCountUp.js` — IntersectionObserver + requestAnimationFrame counter.
- `src/components/` — section and UI components (see inventory below).
- `public/aset/` — profile image, CV PDF, certificate images, gallery images.
- `vite.config.js` — React + Tailwind plugins only.
- `vercel.json` — cache headers for `/aset/*` and `/assets/*` (no SPA rewrite rule).

### 2.3 Component inventory & responsibility

| Component | Used in App | Responsibility |
|---|---:|---|
| `LoadingScreen.jsx` | Yes | Full-screen intro loader with shuffled gallery photo cards + spinner/text. |
| `Navbar.jsx` | Yes | Fixed top nav, section anchors, active-section tracking on scroll, EN/ID toggle, mobile menu. |
| `Hero.jsx` | Yes | Dark hero: profile photo, name, rotating role, intro, CV download, contact CTA, scroll cue. |
| `About.jsx` | Yes | About/education/career cards with custom reveal (does not use `SectionWrapper`). |
| `Skills.jsx` | Yes | Renders 3 `SkillCard`s from static skill data + translated titles. |
| `SkillCard.jsx` | Yes (via Skills) | Skill category card + animated progress bars. |
| `Certifications.jsx` | Yes | Certificate grid + image error fallback + modal preview. |
| `Projects.jsx` | Yes | Project cards (static tech/colors/icons) + translated project copy. |
| `Achievements.jsx` | Yes | Achievement cards with icon map. |
| `Gallery.jsx` | Yes | Masonry gallery, "show more" overlay, lightbox with keyboard/swipe nav. |
| `Statistics.jsx` | Yes | 4 stat counters using `AnimatedCounter`. |
| `AnimatedCounter.jsx` | Yes (via Statistics) | Counter display card; uses `useCountUp`. |
| `Contact.jsx` | Yes | Contact info cards + local-state form (fake submit). |
| `Footer.jsx` | Yes | Social links, credit, fixed scroll-to-top button. |
| `SectionWrapper.jsx` | Yes (many sections) | Shared section title/subtitle + reveal wrapper. |
| `ScrollProgress.jsx` | **No** | Top scroll progress bar (unused). |
| `CursorGlow.jsx` | **No** | Mouse-follow glow effect (unused). |
| `NetworkNodes.jsx` | **No** | Canvas animated network nodes (unused). |
| `ParticleBackground.jsx` | **No** | Fixed canvas particle background (unused). |
| `useScrollReveal.js` | Yes | Shared reveal hook. |
| `useCountUp.js` | Yes | Shared counter hook. |

### 2.4 Architecture observations
- **Good:** simple, readable, section-oriented composition. Content is mostly separated into translations.
- **Mixed:** some data is in translations (copy/lists) while some is hardcoded in components (skill levels, project tech/colors/icons, contact values/links, gallery file names, stat numeric values, loading gallery list). This splits the source of truth.
- **Routing:** `BrowserRouter` is mounted but no routes are defined; the site behaves as a single-page anchor site. Router is currently unnecessary.
- **No global state beyond language/loading:** appropriate for this size.

---

## 3. Section-by-Section Visual Audit

### 3.1 Loading Screen (`LoadingScreen.jsx`)
- **Visual hierarchy:** Centered photo grid + loader text; clear focal point.
- **Layout:** 3x2 grid of photo cards with playful rotations; responsive sizes (`w-28` -> `sm:w-40` -> `md:w-44`).
- **Typography:** Uses mono label (`Loading...`) — matches tech accent.
- **Color/consistency:** Uses theme `bg-bg`/`text-primary`; white photo cards fit warm theme.
- **Spacing:** Adequate.
- **Animation:** Staggered entrance + floating/rotating cards + image crossfade every 800ms; visually active.
- **Issues / improvements:**
  - **Medium:** 800ms image shuffle is busy and can feel distracting; combined with floating motion it risks visual noise (and may feel heavy on low-end/mobile). *Unverified at runtime.*
  - **Medium:** Loader blocks content for a fixed `2200ms` (`App.jsx`) regardless of actual asset readiness; can feel artificial.
  - **Low:** Images use empty `alt=""` (decorative is acceptable) but there is no reduced-motion fallback.
  - **Low:** Gallery file list is duplicated/hardcoded (separately from `Gallery.jsx`).

### 3.2 Navbar (`Navbar.jsx`)
- **Visual hierarchy:** Brand left, nav/toggle right. Simple and readable.
- **Layout:** Fixed top bar, desktop inline menu + mobile hamburger menu.
- **Typography:** Small/medium labels; clear.
- **Color/consistency:** Light surface (`bg-bg/95`, border) matches page; active state uses primary tint.
- **Spacing:** Compact (`h-16`).
- **Animation:** Mobile menu height/opacity expand via Framer Motion.
- **Issues / improvements:**
  - **High:** Fixed navbar height is not compensated by section scroll offset (`scroll-margin-top` missing on sections). Anchor jumps can place section headings behind the navbar. (Code-level observation.)
  - **Medium:** Navbar is always light even when hero is dark; the brand/nav reads fine but the transition feels split (two visual systems touching abruptly).
  - **Medium:** Nav items only include Home/About/Skills/Certifications/Projects/Contact; omits Achievements/Gallery/Statistics (existing sections). This limits discoverability.
  - **Low:** Active section detection uses `scroll` listener and manual loop on every scroll (minor, but avoidable with IntersectionObserver).
  - **Low:** Mobile menu button lacks `aria-label`/`aria-expanded`; active state not exposed via `aria-current`.

### 3.3 Hero (`Hero.jsx`)
- **Visual hierarchy:** Strong name headline, role rotation, intro, CTAs. Good base structure.
- **Layout:** Two-column (photo + text) on desktop, stacked on mobile; left-aligned content.
- **Typography:** Large headline scale is good (`text-4xl` to `7xl`); mono accent for "Hi..." is a nice touch.
- **Color/consistency:** Dark theme (`bg-dark`, `text-dark-text`) creates contrast with the rest of the warm page. Cyan accent is consistent.
- **Spacing:** Comfortable; generous top padding for fixed nav.
- **Animation:** Staggered entrance, role text swap, CTA hover/tap, scroll chevron bounce, green status pulse.
- **Issues / improvements:**
  - **Medium:** Visual identity is safe but generic (rounded-square photo, standard two CTAs, plain dark background). It lacks a distinctive "signature" moment for a premium portfolio.
  - **Medium:** The intro paragraph is very long and dense for a hero; it reduces punch/readability.
  - **Low:** `Download CV` is implemented via JS-created `<a>` click (works) but a plain `<a href download>` would be simpler/more semantic.
  - **Low:** `scrollTo` indicator uses `text-text-muted` while hero is dark-themed (minor contrast/intent mismatch depending on token value).
  - **Low:** Profile image has good alt; no explicit width/height attributes (minor CLS risk, *unverified*).

### 3.4 About (`About.jsx`)
- **Visual hierarchy:** Section title + 3 equal cards. Clear and scannable.
- **Layout:** 3-column grid on desktop, stacked on mobile.
- **Typography:** Readable; education timeline uses small mono year labels.
- **Color/consistency:** Mostly uses tokens, but subtitle uses hardcoded `text-gray-400` (inconsistent with `text-text-muted` used elsewhere).
- **Spacing:** Uses `section-padding` and standard card padding.
- **Animation:** Title and cards reveal on scroll.
- **Issues / improvements:**
  - **Medium:** Cards are visually uniform (same icon-box + title + list pattern) — informative but a bit repetitive.
  - **Low:** "Career Goal" card is sparse compared with Education/Who I Am; creates uneven visual weight.
  - **Low:** Hardcoded `text-gray-400` bypasses theme token.

### 3.5 Skills (`Skills.jsx` + `SkillCard.jsx`)
- **Visual hierarchy:** Category card -> skill rows -> percentage bars. Easy to scan.
- **Layout:** 3-column responsive grid.
- **Typography:** Clear labels and percentage values.
- **Color/consistency:** Uses theme tokens (`accent-bg`, `text-primary`, `bg-border`).
- **Spacing:** Good internal spacing.
- **Animation:** Card reveal + staggered bars animating width.
- **Issues / improvements:**
  - **Medium:** Percentage bars imply precise measurement but values are self-declared; visually polished but can feel arbitrary. (Content/design choice.)
  - **Low:** `color` prop is passed from `Skills.jsx` (`cyan`/`blue`) but `SkillCard.jsx` never uses it (dead prop / incomplete variant system).
  - **Low:** All bars are the same color; category differentiation is minimal.
  - **Low:** `SectionWrapper` passes `align="left"`; other sections alternate alignments, but the alternation feels incidental rather than intentional.

### 3.6 Certifications (`Certifications.jsx`)
- **Visual hierarchy:** Image-first card with metadata and CTA. Good.
- **Layout:** 3-column responsive grid.
- **Typography:** Title/issuer/desc hierarchy is decent; description clamped to 2 lines.
- **Color/consistency:** Uses tokens mostly.
- **Spacing:** Comfortable.
- **Animation:** Card reveal + hover lift; modal fade/scale.
- **Issues / improvements:**
  - **Medium:** Cards are dense (15 items) with identical structure; browsing becomes repetitive. Filtering/grouping (e.g., Networking / Cloud / Competition / Other) would improve UX (future enhancement).
  - **Low:** Modal has no focus trap, no `role="dialog"`/`aria-modal`, and close button relies on icon only; keyboard close works (Escape) which is good.
  - **Low:** "View Certificate" button duplicates the card click action (minor redundancy, not harmful).
  - **Low:** Year fallback displays an em dash character that appears as a replacement glyph in source (`�?"` in some strings) — should be verified/normalized as a proper `—` in content.
  - **Low:** Images are lazy-loaded (good) but no intrinsic dimensions.

### 3.7 Projects (`Projects.jsx`)
- **Visual hierarchy:** Visual banner -> title -> desc -> tags -> CTA.
- **Layout:** 2-column grid.
- **Typography:** Clear.
- **Color/consistency:** Uses tokens for tags/buttons; banner uses hardcoded Tailwind color classes.
- **Spacing:** OK.
- **Animation:** Reveal + hover lift.
- **Issues / improvements:**
  - **High:** "Live Demo" button has no link, no `onClick`, no `href` — it is a non-functional CTA. (`src/components/Projects.jsx`)
  - **High:** Project visuals are placeholder colored blocks with emoji icons instead of real project screenshots/covers; this weakens credibility for a portfolio.
  - **Medium:** Content is generic and has no evidence links (repo/demo/case study). For a personal tech portfolio, projects need proof.
  - **Low (code quality):** `tech.map((t) => ...)` shadows the `t` translation prop. Works now because it renders the string, but it's error-prone.
  - **Low:** Emoji icons depend on platform rendering; can look inconsistent across OS/devices (*unverified*).

### 3.8 Achievements (`Achievements.jsx`)
- **Visual hierarchy:** Icon + title + short description.
- **Layout:** 3-column grid.
- **Typography:** Simple and readable.
- **Color/consistency:** Token-based.
- **Spacing:** Compact.
- **Animation:** Reveal/hover.
- **Issues / improvements:**
  - **Medium:** Very similar card language to Certifications/Statistics (icon-in-box + text). Section differentiation is weak.
  - **Low:** Only 5 items but grid is tuned for 3 columns; last row balance may look uneven (*unverified*).
  - **Low:** Content overlaps conceptually with Certifications ("Seminar Certificates" / competition items) — may feel repetitive.

### 3.9 Gallery (`Gallery.jsx`)
- **Visual hierarchy:** Photo-first masonry with hover title overlay; lightbox for detail.
- **Layout:** CSS columns masonry (`columns-1/2/3`), fixed collapsed max-height.
- **Typography:** Overlay/lightbox text readable.
- **Color/consistency:** Dark overlay/lightbox is appropriate for photos.
- **Spacing:** Good gutter.
- **Animation:** Item reveal, hover zoom, overlay/lightbox transitions.
- **Issues / improvements:**
  - **Medium:** Collapsed state uses a full overlay button over the gallery with `bg-black/50`; this hides content behind a dark veil and can feel heavy. Also the "Show More" affordance covers the whole area (accidental click target is large).
  - **Medium:** `pointer-coarse:*` classes are used for touch hover fallback; Tailwind v4 support depends on config/version behavior (*unverified runtime*).
  - **Low:** Lightbox has no focus trap / dialog semantics; Escape and arrow keys are supported (good).
  - **Low:** When image fails (`onError` hides image), the card container may remain as an empty colored block (*unverified*).
  - **Low:** `gallery.showLess` exists in translations but is not used in UI (no collapse control after expanding).

### 3.10 Statistics (`Statistics.jsx` + `AnimatedCounter.jsx`)
- **Visual hierarchy:** Big number + label.
- **Layout:** 4-column grid.
- **Typography:** Number is prominent.
- **Color/consistency:** Token-based.
- **Spacing:** Balanced.
- **Animation:** Count-up on intersection.
- **Issues / improvements:**
  - **Medium:** Stats feel generic/placeholder-like (round numbers: 15+, 10+, 50+, 1000+). Without context/source they add limited trust.
  - **Low:** Counter has no reduced-motion handling; animation runs once (fine) but no cleanup for `requestAnimationFrame` in `useCountUp`.
  - **Low:** Section is visually similar to other card grids.

### 3.11 Contact (`Contact.jsx`)
- **Visual hierarchy:** Contact channels left, form right. Clear.
- **Layout:** 5-column split (`2 + 3`) on desktop.
- **Typography:** Readable labels/placeholders.
- **Color/consistency:** Mostly tokens, but inputs use hardcoded `bg-[#f1f3f6]`.
- **Spacing:** Good.
- **Animation:** Reveal for cards/form.
- **Issues / improvements:**
  - **High:** Form does not actually send messages. `handleSubmit` prevents default, sets local `sent` state, clears form after timeout. No API/mailto/service integration. The "Message Sent!" feedback is misleading.
  - **Medium:** No direct email/WhatsApp CTA inside the form area as fallback; users expecting form delivery may drop off.
  - **Low:** Hardcoded `bg-[#f1f3f6]` for inputs bypasses theme tokens.
  - **Low:** Inputs rely on visual labels but labels are not explicitly linked with `htmlFor`/`id`.
  - **Low:** Social/contact values are hardcoded in component while labels come from translations (split source of truth).

### 3.12 Footer (`Footer.jsx`)
- **Visual hierarchy:** Simple centered footer.
- **Layout:** Centered stack with social icons and credits.
- **Typography:** Small and unobtrusive.
- **Color/consistency:** Mostly tokens; `text-gray-500` is hardcoded.
- **Spacing:** Adequate.
- **Animation:** Scroll-to-top button animates in.
- **Issues / improvements:**
  - **Medium:** Scroll-to-top button is always visible (`fixed bottom-6 right-6`) once footer renders; it is not tied to scroll depth. It can overlap content on small screens and appears even near top (*code-level*).
  - **Low:** Button has `aria-label` (good) but no show/hide transition based on scroll.
  - **Low:** Footer social set is minimal (Instagram, Email only) and duplicates contact info.

---

## 4. Responsive Audit

> **Method:** Static responsive-code inspection (Tailwind classes, layout structure, overflow/size risks). No real device/browser rendering was executed.

### 4.1 Breakpoint/behavior inspection summary

| Area | Desktop | Tablet | Mobile | Status (code-level) |
|---|---|---|---|---|
| Navbar | Inline nav visible (`md:flex`) | Same as desktop at `md` | Hamburger menu (`md:hidden`) | Working (inspected) |
| Hero | 2-col photo/text | 2-col at `md` | Stacked | Working (inspected) |
| About cards | 3-col | 1-col then `md` 3-col | 1-col | Working (inspected) |
| Skills | 3-col (`lg`) | 2-col (`sm`) | 1-col | Working (inspected) |
| Certifications | 3-col (`lg`) | 2-col (`sm`) | 1-col | Working (inspected) |
| Projects | 2-col (`sm`) | 2-col | 1-col | Working (inspected) |
| Achievements | 3-col (`lg`) | 2-col (`sm`) | 1-col | Working (inspected) |
| Gallery | 3-col masonry (`lg`) | 2-col (`sm`) | 1-col | Working (inspected) |
| Statistics | 4-col (`lg`) | 2-col (`sm`) | 1-col | Working (inspected) |
| Contact | 5-col split (`lg`) | stacked | stacked | Working (inspected) |
| Footer | centered | centered | centered | Working (inspected) |

### 4.2 Findings
- **High:** No `scroll-margin-top` / scroll padding for fixed header. On all screen sizes, anchor navigation can hide section titles behind the navbar. Files: `src/index.css` (no offset), sections use plain `id`.
- **Medium:** Long unbroken strings can overflow on small screens in some contexts (email/URLs are generally safe, but overall no global `overflow-wrap` strategy). *Unverified runtime.*
- **Medium:** Gallery lightbox image uses `max-h-[70vh] w-auto max-w-full` (good), but navigation buttons are absolutely positioned near edges; on very small screens they may crowd content. *Unverified runtime.*
- **Medium:** Fixed scroll-to-top button may overlap Contact/Footer content or interactive elements on small screens; no safe-area spacing.
- **Low:** Hero image fixed square sizes (`w-44` up to `md:w-72`) are safe; no obvious overflow.
- **Low:** `body { overflow-x: hidden; }` masks accidental horizontal overflow but can also hide layout bugs.
- **Low:** Mobile nav menu has no max-height/scroll handling; with more items it could exceed viewport (*minor future risk*).

### 4.3 Unverified responsive items (require runtime/device check)
- Actual horizontal overflow on narrow devices (320px width).
- Tap target comfort for mobile (buttons/links generally look okay by size classes).
- Gallery masonry visual balance and image cropping quality across real assets.
- Lightbox swipe gesture behavior on touch devices.
- Text wrapping for long Indonesian/English education addresses on small screens.

---

## 5. Functionality Audit

| Feature | Status | Evidence (code-level) | Notes |
|---|---|---|---|
| Navigation anchor links (desktop) | **Working (inspected)** | `Navbar.jsx` uses `querySelector(href).scrollIntoView({behavior:'smooth'})`; section IDs exist in Hero/About/Skills/Certifications/Projects/Contact | Offset behind fixed navbar not handled. |
| Mobile navigation | **Working (inspected)** | `isOpen` state toggles menu; clicking item closes menu and scrolls | No `aria-expanded`/focus management. |
| Language switching EN/ID | **Working (inspected)** | `LanguageContext.jsx` toggles `en/id`; `t()` used across components; both translation files exist with matching key structure for used keys sampled | Some unused keys exist (`activities`, `gallery.showLess`). |
| Download CV | **Working (inspected)** | Hero creates temporary `<a>` with `/aset/CV/CURRICULUM VITAE HAFIDS.pdf` and `download` attr | File exists in `public/aset/CV/`. Runtime download behavior *unverified* but path/code is correct. |
| Contact form | **Partially Working / Not Working (delivery)** | `Contact.jsx` `handleSubmit` prevents default, sets `sent`, resets form; no fetch/mailto/API | UI feedback works by code; **actual message delivery not implemented**. |
| WhatsApp link | **Working (inspected)** | `https://wa.me/6281574892206` with `target=_blank` | External destination not opened during audit. |
| Instagram link | **Working (inspected)** | `https://instagram.com/mhapit_` in Contact/Footer | External destination not opened during audit. |
| Email link | **Working (inspected)** | `mailto:alghifahri.hafids@gmail.com` | Mail client behavior *unverified*. |
| Certificate preview modal | **Working (inspected)** | Card click sets `selected`; modal renders image `/aset/${item.img}`; close on overlay click/X/Escape; body scroll locked | Focus trap/ARIA dialog semantics missing. |
| Gallery expansion ("See More") | **Working (inspected)** | `showAll` state toggles; collapsed max-height + overlay button | No "Show Less" UI even though translation key exists. |
| Gallery lightbox | **Working (inspected)** | `selectedIdx` state; click image opens; close on backdrop/X | Depends on image assets (present). |
| Gallery keyboard navigation | **Working (inspected)** | `keydown` handler for Escape/ArrowLeft/ArrowRight when lightbox open | Only active when lightbox open (good). |
| Gallery swipe navigation | **Working (inspected, code-level)** | `onTouchStart/onTouchEnd` delta threshold 50px | Real touch behavior *unverified*. |
| Scroll-to-top | **Working (inspected)** | Footer button calls `window.scrollTo({top:0,behavior:'smooth'})`; also has `aria-label` | Always visible (not scroll-position based). |
| Project links ("Live Demo") | **Not Working** | Button has no `href`/onClick/navigation; no project URLs in data | Placeholder CTA. |
| Loading screen behavior | **Working (inspected)** | `App.jsx` timeout 2200ms; AnimatePresence exit animation; main content hidden while loading | Fixed timer, not asset-driven. |

---

## 6. Design System Audit

### 6.1 Existing tokens (`src/index.css` `@theme`)
- **Colors:** `--color-primary` (#0891b2), `--color-bg` (#faf6ef), `--color-card` (#ffffff), `--color-border` (#ece4d8), `--color-text` (#2b2721), `--color-text-muted` (#6b6356), dark set (`--color-dark*`).
- **Fonts:** `--font-sans` (Inter, system-ui), `--font-mono` (JetBrains Mono).
- **Radius:** mostly ad-hoc (`rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`); card uses `1rem`.
- **Shadows:** ad-hoc (`shadow-md`, `shadow-xl`, `shadow-2xl`, card custom shadow).
- **Spacing scale:** mostly Tailwind utilities; section padding standardized via `.section-padding`.
- **Animation patterns:** Framer Motion reveal variants repeated per component; CSS keyframes `fadeInUp`/`fadeInScale` defined but not referenced.

### 6.2 Reusable patterns/components
- Reusable: `SectionWrapper`, `SkillCard`, `AnimatedCounter`, `useScrollReveal`, `useCountUp`, `.card` class.
- Partially reusable: modal patterns exist in both Certifications and Gallery but implemented separately.

### 6.3 Inconsistencies (hardcoded vs token)
- **Hardcoded colors outside tokens:**
  - `text-gray-400` — `About.jsx` subtitle, (and old pattern).
  - `text-gray-500` — `Footer.jsx`.
  - `bg-[#f1f3f6]` — `Contact.jsx` inputs.
  - `bg-gray-100`, `text-gray-400` — certificate image fallback.
  - `bg-green-500`, `text-red-500 fill-red-500` — status/heart accents (acceptable as semantic accents, but not tokenized).
  - `from-cyan-500 to-blue-500` — `ScrollProgress.jsx` (unused) diverges from single-accent direction.
  - `bg-blue-500` — `CursorGlow.jsx` (unused) diverges.
- **Theme duplication:** `index.html` body sets `bg-[#faf6ef] text-gray-600` while CSS also sets body background/color.
- **Naming/semantic drift:** `--color-dark-text-muted` is `#9ca3af` (gray-blue) while light muted is warm brown-gray; intentional dark theme but should be documented as a system.
- **Typography system:** no explicit type scale tokens (sizes are utility-picked per section). Hero intro jumps to `text-lg/md:text-2xl` which is large for body copy.
- **Component consistency:** About section header is hand-built instead of using `SectionWrapper`; Projects/Certifications cards have different internal structures with no shared "ProjectCard/MediaCard" abstraction.

---

## 7. Code Quality Findings

### 7.1 Unused / dead code
- **Unused components (not imported by App):** `CursorGlow.jsx`, `NetworkNodes.jsx`, `ParticleBackground.jsx`, `ScrollProgress.jsx`. (Confirmed by `App.jsx` imports.)
- **Unused translation keys/data:** `activities` section content exists in EN/ID translations but no `Activities` component/section is rendered. `gallery.showLess` exists but not used.
- **Unused CSS keyframes:** `fadeInUp`, `fadeInScale` defined in `index.css` but not referenced.
- **Unused prop:** `color` passed to `SkillCard` by `Skills.jsx` but not consumed.

### 7.2 Potential bugs / code smells
- **High:** `Projects.jsx` — `tech.map((t) => ...)` shadows the `t` translation prop. Safe only by accident.
- **Medium:** `Contact.jsx` fake-submit presents as real success (`Message Sent!`) with no delivery mechanism.
- **Medium:** `Navbar.jsx` scroll handler runs on every scroll event and queries DOM each time; acceptable now, but not ideal. No cleanup issue, but could use observer/ throttling.
- **Medium:** `ParticleBackground.jsx` resize listener cleanup bug: adds anonymous `() => { resize(); createParticles() }` but removes `resize` only. Also fixed-canvas `z-0` could conflict if reused.
- **Medium:** `NetworkNodes.jsx` resize handler also removes `resize` but added anonymous wrapper; on resize it calls `init()` without clearing `nodes` array (node accumulation/leak) and also rebinds incorrectly.
- **Medium:** `CursorGlow.jsx` updates React state on every `mousemove` (re-render per mouse move). Would be costly if enabled.
- **Low:** `useCountUp.js` starts a `requestAnimationFrame` loop with no cancellation on unmount.
- **Low:** `Footer.jsx` renders scroll-to-top button always; mounted inside footer component but visually fixed globally.
- **Low:** `index.html` body hardcodes classes that duplicate CSS theme.

### 7.3 Accessibility
- **Medium:** Modals (certificate/gallery lightbox) lack `role="dialog"`, `aria-modal="true"`, focus trap, and focus return on close.
- **Medium:** Mobile menu button has no `aria-label`/`aria-expanded`/`aria-controls`.
- **Low:** Several icon-only buttons rely on visual icons (mobile menu/close/lightbox arrows have no text label except scroll-to-top which does have `aria-label`).
- **Low:** Form labels are not associated with inputs via `htmlFor`/`id`.
- **Low:** Loading screen image alts are empty (acceptable for decorative sequence).
- **Low:** No visible "skip to content" link.

### 7.4 Performance / assets
- **Medium:** Gallery/certificate images are large JPG/PNG assets in `public/aset` (some multi-MB by file type/size expectation; exact sizes not fully measured). No responsive image variants/srcset.
- **Low:** Loading screen preloads/displays 6 gallery images immediately; `Gallery` lazy-loads images (good).
- **Low:** `react-router-dom` is included but unused beyond `BrowserRouter` wrapper.
- **Low:** Framer Motion is used heavily (expected for this design) but no reduced-motion handling.
- **Positive:** `vercel.json` sets long cache headers for `/aset/*` and `/assets/*`.

### 7.5 Semantic/SEO/markup
- **Low:** Page uses a single `<h1>` in Hero (good). Section headings use `<h2>` (good).
- **Low:** `<html lang="en">` is static while site supports ID/EN toggle (minor i18n/SEO mismatch).
- **Low:** Main landmark exists (`<main>`), nav/footer landmarks exist.
- **Low:** BrowserRouter without Vercel SPA rewrite can break direct URL refresh on non-root routes if routes are added later (currently low risk because no routes).

### 7.6 Console/build errors
- **Not executed.** No build/lint/dev server run was performed to avoid side effects and to keep audit read-only. Lint/build status is **unverified** (recommend running `npm run lint` and `npm run build` in a safe environment).

---

## 8. Critical Issues

| # | Severity | Issue | Location | Recommendation |
|---|---|---|---|---|
| 1 | **High** | Project "Live Demo" CTA is non-functional (no link/action). | `src/components/Projects.jsx` | Replace with real project links (demo/repo/case study). If no link exists, change CTA to "Case Study"/"Details" or hide until available. |
| 2 | **High** | Contact form falsely indicates success without sending data. | `src/components/Contact.jsx` | Integrate a real delivery path (Formspree/EmailJS/server endpoint) or switch to clear mailto/WhatsApp CTA flow; never show "Sent" unless confirmed. |
| 3 | **High** | Fixed navbar can overlap anchored section headings (no scroll offset). | `src/index.css`, all section containers (`#about`, `#skills`, etc.) | Add `scroll-margin-top` to sections (e.g., `scroll-mt-20/24`) and/or global `scroll-padding-top`. |
| 4 | **High** | Projects section lacks credible proof (no screenshots, no links, placeholder emoji banners). | `src/components/Projects.jsx`, `src/translations/*` | Add real visuals/case-study data structure (image, role, outcome, stack, links). |
| 5 | **Medium** | Design token inconsistency (hardcoded colors mixed with theme tokens). | `About.jsx`, `Contact.jsx`, `Footer.jsx`, `Certifications.jsx`, `index.html` | Normalize to theme tokens/CSS variables; extend theme where needed (input surface, subtle text, semantic success/danger). |
| 6 | **Medium** | Unused components/hooks/artifacts create maintenance noise and some contain latent bugs. | `CursorGlow.jsx`, `NetworkNodes.jsx`, `ParticleBackground.jsx`, `ScrollProgress.jsx`, translations `activities` | Remove, or intentionally integrate behind a clear design decision; fix leaks before using. |

---

## 9. Recommended Improvements

### Priority A — Fix before visual redesign
1. **Fix anchor offset for fixed navbar** (High) — `src/index.css` / section wrappers. Add `scroll-margin-top`.
2. **Make Contact honest/functional** (High) — `Contact.jsx`. Real submission or explicit mailto/WA fallback.
3. **Repair Projects CTA/data model** (High) — `Projects.jsx` + translations. Add `demoUrl`/`repoUrl`/`image`/`status`.
4. **Fix small code smell in Projects map** (Low but quick) — rename map arg (`techItem`) to avoid shadowing `t`.

### Priority B — Design system consolidation
5. **Unify color usage to tokens** (Medium) — replace `gray-*`/hex literals with theme tokens.
6. **Define type/spacing/component rules** (Medium) — heading scale, body width, section rhythm, card variants.
7. **Normalize section header pattern** (Low) — use `SectionWrapper` consistently or make About intentionally distinct.
8. **Add reduced-motion support** (Medium) — respect `prefers-reduced-motion` for Framer/counter/canvas/loader.

### Priority C — Premium visual uplift (next phase)
9. **Hero redesign pass** — stronger personal branding, tighter copy, clearer value proposition, more intentional visual composition.
10. **Projects as case studies** — real screenshots/mockups, outcome-focused copy, credible links.
11. **Reduce card repetition** — vary layout per section (featured project, timeline, editorial gallery/stats).
12. **Improve navigation IA** — include key sections or add secondary in-page index; reflect active state more clearly.
13. **Accessibility pass** — dialog semantics/focus trap, form label association, aria labels, keyboard/focus styles audit.
14. **Performance pass** — optimize large images (responsive sizes/WebP), consider removing unused router dependency.

---

## 10. Proposed Design Direction

### Direction name
**"Warm Technical Editorial"** — a premium personal portfolio that feels like a calm, credible engineering notebook, not a generic dev template.

### Visual principles (to preserve + evolve)
- **Preserve:** warm cream background (`#faf6ef`) and cyan/teal accent (`#0891b2`) as the core identity.
- **Hierarchy first:** one strong hero statement, then clear section pacing with generous whitespace and deliberate type scale.
- **Editorial layout:** mix layouts (not all equal cards) — e.g., featured project row, compact credentials list/timeline, masonry gallery with calmer framing, stats as supporting proof.
- **Personal + technical:** subtle infrastructure/network motifs (grid lines, topology-inspired dividers, precise mono labels) used sparingly; no neon/glow overload.
- **Purposeful motion:** short entrance/reveal and meaningful interaction feedback only; remove constant ambient motion where it adds noise.
- **Trust & credibility:** real project visuals, real links, concrete outcomes, honest contact behavior.

### Suggested section-level direction (for next phase)
- **Hero:** keep dark/light contrast concept but make the transition intentional; tighten intro copy; add a signature visual (subtle structured grid/topology line) and clearer CTA hierarchy.
- **About/Education:** convert to a more editorial split layout (profile narrative + timeline).
- **Skills:** keep bars or switch to grouped capability matrix; reduce "percentage precision" feel.
- **Certifications:** add filter/tabs or grouped categories; keep modal preview.
- **Projects:** flagship section — case-study cards with cover image, problem/solution/result, stack, links.
- **Gallery/Stats:** support sections with calmer styling; stats only if backed by meaningful context.
- **Contact:** simple, trustworthy contact panel with real submission or direct-contact-first layout.

### Avoid (explicit)
- Generic AI neon gradient hero, glassmorphism everywhere, over-animated backgrounds, RGB accents, repetitive identical cards for every section.

---

## Appendix A — Quick Evidence Notes (selected)
- Unused components: no imports in `src/App.jsx` for `CursorGlow`, `NetworkNodes`, `ParticleBackground`, `ScrollProgress`.
- `BrowserRouter` used in `src/main.jsx` but no `<Routes>`/`<Route>` in app.
- Hardcoded color samples: `About.jsx` (`text-gray-400`), `Contact.jsx` (`bg-[#f1f3f6]`), `Footer.jsx` (`text-gray-500`).
- Project CTA has no action: `src/components/Projects.jsx` button (no `href`/`onClick`).
- Contact fake send: `src/components/Contact.jsx` `handleSubmit` sets local state only.
- Scroll offset missing: no `scroll-margin-top`/`scroll-padding-top` in `src/index.css`; sections use `id` only.
- Resize listener cleanup issues: `ParticleBackground.jsx`, `NetworkNodes.jsx` (anonymous add vs different remove reference).
- Translation/content duplication: gallery file names hardcoded in `LoadingScreen.jsx` and `Gallery.jsx`; contact values hardcoded in `Contact.jsx`.

*End of Phase 01 audit report.*
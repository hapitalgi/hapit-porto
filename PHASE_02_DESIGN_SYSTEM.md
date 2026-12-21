# PHASE 02 — DESIGN SYSTEM
## Hafids Portfolio (`D:\costemer\hapit-porto`)

**Phase:** 02 — Design System & UX Foundation  
**Status:** Foundation/spec defined (no section redesign implemented)  
**Direction:** Warm Technical Editorial  
**Based on:** Phase 01 audit (`PHASE_01_AUDIT_REPORT.md`) + current source inspection

---

## 1. Design Intent

### Brand/personality
A premium personal portfolio for **Muhammad Hafids Alghifahri** (TKJT student, SMK Madinatul Quran) with a credible technical identity in:
- Networking
- Linux Administration
- Cybersecurity
- IT Infrastructure

### Visual character
- **Warm, not sterile:** cream paper-like background, warm neutrals, calm contrast.
- **Technical, not flashy:** cyan/teal accent used as signal color (links, focus, key highlights), not as neon decoration.
- **Editorial, not template:** strong typography hierarchy, intentional spacing, varied section compositions.
- **Professional, not corporate-generic:** personal voice, real evidence (certificates/projects), restrained motion.

### Guardrails
- Preserve warm cream + cyan identity.
- No neon/RGB, no heavy gradients, no excessive glassmorphism.
- No unnecessary animation.
- No repetitive "same card everywhere" layouts in Phase 03.
- Keep EN/ID content and existing functionality intact.

---

## 2. Color System

### 2.1 Core palette (preserved)

| Role | Token (semantic) | Value | Notes |
|---|---|---|---|
| Background | `--color-background` | `#FAF6EF` | Warm cream page background (existing). |
| Surface | `--color-surface` | `#FFFFFF` | Default card/surface. |
| Surface elevated | `--color-surface-elevated` | `#FFFDFA` | Slightly warm elevated surface (modal/premium card). |
| Surface muted | `--color-surface-muted` | `#F3EEE6` | Subtle section/panel tint, input alt surface. |
| Accent (primary) | `--color-accent` | `#0891B2` | Main signal color (CTA, links, active, focus). |
| Accent hover | `--color-accent-hover` | `#0A7F9A` | Hover/pressed for accent controls. |
| Accent soft | `--color-accent-soft` | `rgba(8,145,178,0.08)` | Tints, icon boxes, subtle highlights. |
| Accent line | `--color-accent-line` | `rgba(8,145,178,0.25)` | Borders/dividers with accent presence. |
| Text primary | `--color-text-primary` | `#2B2721` | Headings, primary content. |
| Text secondary | `--color-text-secondary` | `#6B6356` | Body/supporting text. |
| Text inverse | `--color-text-inverse` | `#F3F4F6` | Text on dark surfaces. |
| Border subtle | `--color-border-subtle` | `#ECE4D8` | Default borders/dividers. |
| Border strong | `--color-border-strong` | `#D8CFBF` | Hover/active border, scrollbar thumb. |
| Dark section bg | `--color-dark` | `#0A0A0F` | Hero/dark editorial sections. |
| Dark surface | `--color-dark-surface` | `#141420` | Dark cards/panels. |
| Dark border | `--color-dark-border` | `#1F1F30` | Dark-mode borders. |
| Dark muted text | `--color-dark-text-muted` | `#9CA3AF` | Secondary text on dark. |
| Focus | `--color-focus` | `#0891B2` | Focus ring/outline. |

### 2.2 Compatibility mapping
Existing tokens are kept to avoid breaking current components:

| Existing token | Maps to semantic role |
|---|---|
| `--color-bg` | Background |
| `--color-card` | Surface |
| `--color-border` | Border subtle |
| `--color-text` | Text primary |
| `--color-text-muted` | Text secondary/muted |
| `--color-primary` | Accent |
| `--color-dark*` | Dark section system |

**Rule for Phase 03:** prefer semantic tokens for new/updated styles; migrate old hardcoded colors (`gray-*`, hex literals) to tokens when touching a component.

### 2.3 Color usage rules
- **Backgrounds:** use `background/surface/surface-muted`; avoid pure gray page backgrounds.
- **Accent usage (max 1 dominant accent):** cyan for CTAs, active nav, links, icons, focus, key metrics. Do not color every element.
- **Text:** primary for headings, secondary for body/meta. Never use low-contrast gray on cream.
- **Dark sections:** use dark tokens only for intentionally dark blocks (Hero, modal/lightbox). No random dark cards in light sections.
- **Semantic states (minimal):**
  - Success: `#16A34A` (used sparingly, e.g. availability dot) — keep as semantic exception.
  - Error/destructive: `#DC2626` (only if needed for real form validation).
  - Do not introduce extra decorative status colors.

### 2.4 Contrast guidance (WCAG-minded)
- Primary text on cream: `#2B2721` on `#FAF6EF` — strong.
- Secondary text on cream: `#6B6356` on `#FAF6EF` — use for body/meta, avoid for tiny text.
- Accent on cream: `#0891B2` for text/links should be used at readable sizes (>=14px) or with underline/icon support.
- White text on accent button: ensure button uses solid accent and bold/medium label.
- Dark section text: `#F3F4F6` primary, `#9CA3AF` secondary.

---

## 3. Typography

### 3.1 Font families
- **Sans (primary):** `Inter`, system-ui, sans-serif — UI, headings, body.
- **Mono (accent):** `JetBrains Mono`, monospace — technical labels, small metadata, section index/eyebrow, code-like accents.

### 3.2 Type scale (desktop / mobile)

| Role | Mobile | Desktop | Weight | Line height | Tracking | Usage |
|---|---:|---:|---:|---:|---:|---|
| Display / Hero name | 36–40px (`text-4xl/5xl`) | 56–72px (`text-6xl/7xl`) | 700 | 1.05–1.1 | tight (`-0.02em`) | Hero name only |
| Section heading (H2) | 30–32px (`text-3xl`) | 40–48px (`text-4xl/5xl`) | 700 | 1.15 | tight | Section titles |
| Card heading (H3) | 18–20px (`text-lg/xl`) | 20–24px (`text-xl`) | 600 | 1.3 | normal | Card/project titles |
| Body lead | 16–18px | 18–20px | 400/500 | 1.7 | normal | Hero intro, section intro (short) |
| Body | 14–16px | 16px | 400 | 1.75 | normal | Descriptions |
| Small/meta | 12–13px | 13–14px | 400/500 | 1.6 | normal | Dates, captions, helper text |
| Eyebrow/technical label | 12px | 12–13px | 500 | 1.4 | wide (`0.08–0.12em`) | Mono labels, section kickers |

### 3.3 Typography rules
- Use **one display moment** per page (Hero name). Other sections use H2 scale.
- Keep hero intro to 1–2 short paragraphs / max ~45 words before CTAs.
- Section subtitles: max 1–2 lines, ~80–120 chars.
- Card descriptions: 2–4 lines; avoid long blocks.
- Use monospace sparingly (eyebrows, tags/meta, small technical cues), not for long body text.
- Avoid all-caps except tiny mono labels.

### 3.4 Heading hierarchy
- H1: Hero name (single).
- H2: Section titles.
- H3: Card/item titles.
- H4: optional sub-item titles inside cards (rare).

---

## 4. Spacing & Layout

### 4.1 Layout tokens (guideline)

| Token | Value | Usage |
|---|---:|---|
| Container max width | `1200px` (`max-w-6xl`/`max-w-7xl` used selectively) | Standard content width |
| Narrow content width | `720px` (`max-w-2xl`) | Subtitles/intro text |
| Section padding Y (desktop) | `96px` (`py-24`) | Standard sections |
| Section padding Y (mobile) | `64px` (`py-16`) | Standard sections |
| Section padding X | `20px` mobile / `24px+` desktop | Horizontal gutter |
| Grid gap | `16px / 24px / 32px` | Cards/grids by density |
| Card padding | `24px` (compact 20px) | Standard card |
| Heading to subtitle | `16px` | Section header rhythm |
| Header block to content | `48px` desktop / `32px` mobile | Section spacing |

### 4.2 Layout rules
- Keep content aligned to a consistent container edge.
- Use `max-w-7xl mx-auto px-5` (existing) as base container unless a section needs narrower editorial width.
- Prefer 8px spacing rhythm (8/16/24/32/48/64/96).
- Avoid oversized vertical gaps between related elements.
- Do not rely on `overflow-x: hidden` to hide layout bugs; fix overflow at source.

### 4.3 Anchor offset foundation
- Global `scroll-padding-top: 5.5rem` added in `src/index.css` (minimal foundation fix) to account for fixed navbar.
- Phase 03 may also add section-level `scroll-mt-*` where needed.

---

## 5. Component System (Standards)

### 5.1 Buttons
**Primary button**
- Background: accent (`--color-accent`), text: white/inverse.
- Radius: `12px` (`rounded-xl`).
- Padding: `12px 24px` (h ~48px).
- Font: 14–16px medium/semibold.
- Hover: accent-hover + slight lift/shadow (subtle). Focus: visible 2px focus ring.

**Secondary button**
- Background: transparent/surface.
- Border: `1px` border subtle/strong.
- Text: text primary; hover to accent.
- Same size/radius as primary.

**Text link / inline action**
- Text accent, underline on hover or subtle color shift.
- Use for "View details", external references.

### 5.2 Navigation link
- Default: text secondary.
- Hover: text primary.
- Active: accent text + accent-soft background or understated indicator.
- Mobile nav item: full-width, 44px+ tap height.

### 5.3 Content card (base)
- Surface: white / surface-elevated.
- Border: 1px subtle.
- Radius: 16px.
- Shadow: very soft resting shadow.
- Hover (interactive only): border accent-line + slight translateY(-2 to -4px) + soft shadow.
- Non-interactive cards should not "jump" excessively.

### 5.4 Project card (editorial)
- Must support: cover image/screenshot, title, short problem/outcome summary, tech tags, links (demo/repo/case study).
- Layout should be more editorial than current colored block (featured row or image-led card).
- CTA must be honest: hide/replace when no link exists.

### 5.5 Skill indicator
- Keep simple and readable. Options for Phase 03: refined bar, grouped matrix, or level labels.
- If bars remain, use consistent accent color and avoid fake-precision feel (consider labels like Core/Strong/Familiar or keep % but secondary).
- Category differentiation by icon/label, not multiple loud colors.

### 5.6 Section heading
- Structure: eyebrow/mono kicker (optional) + H2 + subtitle.
- Alignment: default left for editorial feel; center only for short/closing sections.
- Accent line: one subtle line or small marker, not multiple competing decorations.
- Use one shared pattern (SectionWrapper evolved) for consistency.

### 5.7 Badge / tag
- Small radius (8px/full), accent-soft background, accent text or neutral muted variant.
- Used for tech stack, categories, metadata.

### 5.8 Modal / lightbox
- Overlay: dark translucent + blur minimal.
- Content: centered, max width/height constrained, rounded corners.
- Controls: close button, keyboard Escape, arrow nav where applicable.
- Must include: `role="dialog"`, `aria-modal="true"`, focus management (Phase 03 implementation).

### 5.9 Form input / textarea
- Surface: `surface-muted` or white with subtle border.
- Radius: 12px.
- Text: primary; placeholder: secondary/muted.
- Focus: accent border + focus ring (visible).
- Label: always visible and associated with input (`htmlFor`/`id`).
- Validation/error states: only when real validation/delivery exists.

---

## 6. Motion & Interaction

### 6.1 Motion tokens (guideline)
- Duration fast: 150–200ms (hover/focus).
- Duration base: 300–400ms (UI transitions).
- Duration reveal: 500–700ms (section entrance).
- Easing: `ease-out` / `[0.25, 0.46, 0.45, 0.94]` (existing, acceptable).

### 6.2 Rules
- Animate opacity/transform only where possible.
- One entrance animation per element (no repeated looping except intentional hero cue).
- Avoid constant ambient motion (shuffling loaders/background particles) unless subtle and optional.
- Respect `prefers-reduced-motion` in Phase 03 (disable non-essential motion).
- Hover effects: subtle; no dramatic scaling.

---

## 7. Iconography & Imagery

- **Icons:** Lucide React, stroke style, consistent size (16/18/20/24).
- **Icon containers:** accent-soft background, accent icon, rounded-xl.
- **Photography:** real photos (profile, gallery, certificates). No fake stock images.
- **Project images:** use real screenshots/case-study visuals in Phase 03; do not invent.
- **Image treatment:** consistent radius, object-fit cover, subtle border/shadow, lazy loading for non-hero images.

---

## 8. Accessibility Baseline (for Phase 03)

- Visible keyboard focus on all interactive elements.
- Minimum tap target 44x44px.
- Semantic landmarks: nav/main/footer/section headings.
- Labels for icon-only buttons.
- Form labels associated to controls.
- Modal dialog semantics + focus trap.
- `prefers-reduced-motion` support.
- Language attribute consideration when switching EN/ID (future improvement).

---

## 9. Implementation Notes (Phase 03 handoff)

- **Do not break:** loading, nav anchors, EN/ID toggle, CV download, contact links, certificate modal, gallery lightbox, scroll-to-top.
- **Migrate incrementally:** when touching a component, replace hardcoded colors with semantic tokens.
- **Keep data honest:** no fake project links, no fake "message sent" without delivery.
- **Files likely touched in Phase 03:** section components, `SectionWrapper`, `Navbar`, `index.css` (component classes/utilities), translations only if copy adjustments needed.
- **No new dependencies** unless absolutely necessary and justified.
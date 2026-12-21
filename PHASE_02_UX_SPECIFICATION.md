# PHASE 02 — UX SPECIFICATION
## Hafids Portfolio (`D:\costemer\hapit-porto`)

**Phase:** 02 — Design System & UX Foundation  
**Status:** Specification only (no section redesign implemented)  
**Companion doc:** `PHASE_02_DESIGN_SYSTEM.md`

---

## 1. UX Goals

1. **Clarity:** visitors understand who Hafids is, what he does, and what he can do within 5–10 seconds.
2. **Credibility:** skills, certificates, projects, and activities feel real and verifiable.
3. **Ease of navigation:** one-page flow is smooth, predictable, and not obstructed by the fixed navbar.
4. **Professional contact path:** users can contact Hafids without confusion or false feedback.
5. **Responsive confidence:** layout works cleanly on mobile, tablet, and desktop.
6. **Accessibility baseline:** keyboard, focus, labels, and motion preferences are respected.

---

## 2. Information Architecture (Current, preserved)

### Primary section order
1. Loading Screen (entry overlay)
2. Navbar (global)
3. Hero (intro / primary CTA)
4. About
5. Skills
6. Certifications
7. Projects
8. Achievements
9. Gallery
10. Statistics
11. Contact
12. Footer

### IA notes
- Keep this order for Phase 03 unless a small reorder is explicitly approved.
- **Projects** should become the main credibility section (after Skills/Certifications or near them) — current position is acceptable.
- **Statistics** are supporting proof; keep them secondary and honest.
- **Gallery** is supporting personality/activity evidence; keep but avoid dominating.

---

## 3. Navigation UX

### 3.1 Fixed navbar behavior
- Navbar remains fixed at top.
- Height target: 64px desktop/mobile (`h-16` currently). Keep stable.
- Background: light surface with subtle border/blur (current direction) to match warm theme.
- On scroll: may gain subtle shadow/border emphasis (already present) but avoid dramatic size changes.

### 3.2 Anchor offset (required)
- Problem (Phase 01): anchored sections can hide behind fixed navbar.
- Foundation applied in Phase 02: `html { scroll-padding-top: 5.5rem; }` in `src/index.css`.
- Phase 03 rule: all anchor targets (`#hero`, `#about`, `#skills`, `#certifications`, `#projects`, `#achievements`, `#gallery`, `#statistics`, `#contact`) must land with visible heading.
- If a section uses custom layout, also add `scroll-mt-24` as backup.

### 3.3 Active section indication
- Active nav item must clearly indicate current section.
- Visual treatment: accent text + subtle accent-soft background or underline indicator (restrained).
- Detection: IntersectionObserver preferred over scroll-loop in Phase 03 refactor (optional); current scroll handler acceptable if stable.
- Active state must be visible in both desktop and mobile menus.

### 3.4 Desktop navigation
- Items: Home, About, Skills, Certificates, Projects, Contact (current). 
- Recommendation for Phase 03: consider adding Achievements/Gallery only if space allows; otherwise keep primary set and use in-page flow. Do not overcrowd.
- Language toggle stays near nav items (right side).
- Brand click returns to Hero/top.

### 3.5 Mobile navigation
- Hamburger toggles menu panel.
- Menu closes on: link click, route/section selection, optional Escape/outside click (Phase 03 improvement).
- Tap targets >= 44px height.
- No horizontal overflow.
- Add `aria-label`, `aria-expanded`, `aria-controls` to toggle button in Phase 03.

### 3.6 Smooth scrolling
- Keep smooth scrolling for anchor navigation.
- Respect `prefers-reduced-motion`: when reduced motion is enabled, use instant scroll.
- Keep browser/native behavior predictable.

### 3.7 Scroll-to-top
- Current issue: always visible.
- Target behavior: show after user scrolls past ~500px (or past Hero); hide near top.
- Position: bottom-right, avoid overlapping contact form actions on small screens.
- Must have `aria-label`, visible focus state, and safe spacing from viewport edge.

---

## 4. Responsive Foundation

### 4.1 Breakpoints

| Name | Range | Layout intent |
|---|---|---|
| Mobile | 320px–767px | Single column, stacked content, full-width CTAs where appropriate |
| Tablet | 768px–1023px | 2-column grids where useful, balanced spacing |
| Desktop | 1024px+ | Multi-column editorial layouts, max content width constrained |

### 4.2 Container & grid rules
- Main container: `max-w-7xl mx-auto px-5` (existing baseline). Keep consistent.
- Content/narrow text: `max-w-2xl` or `max-w-3xl` for subtitles and long intro.
- Grids:
  - Cards: 1 col mobile / 2 col tablet / 3 col desktop (or 4 for small stats).
  - Hero: 1 col mobile / 2 col desktop.
  - Contact: stacked mobile-tablet / 2+3 split desktop.

### 4.3 Mobile rules (320–767px)
- No horizontal scroll.
- Navbar: brand + controls only; menu collapses.
- Hero: image above or below text but with clear hierarchy; name remains dominant; CTAs stack or wrap.
- Section headings: left-aligned by default for readability.
- Cards: full width, comfortable padding (20–24px).
- Gallery: single column or 2-column only if images remain readable.
- Lightbox: image fits viewport; controls reachable; swipe supported.
- Form: single column fields.
- Fixed buttons (scroll-top): do not cover input/send button.

### 4.4 Tablet rules (768–1023px)
- 2-column card grids for Skills/Certifications/Projects/Achievements/Statistics.
- Hero can switch to 2-column at md with controlled image size.
- Maintain readable line lengths (60–80 chars for body).

### 4.5 Desktop rules (1024px+)
- Use available width intentionally; avoid stretched text lines.
- Multi-column grids (3–4) only when content density supports it.
- Hero uses strong editorial composition with clear CTA area.
- Hover states enabled, but all actions must also work without hover.

### 4.6 Responsive content rules
- Long text (education addresses, descriptions) must wrap naturally (`overflow-wrap: anywhere` where needed).
- Images must keep aspect ratio (`object-cover`, constrained heights).
- Avoid fixed heights for text containers.
- Use responsive typography scale (Section 3 of Design System).

---

## 5. Section UX / Visual Direction Specifications

### 5.1 Loading Screen — "Minimal branded entry"
- **Purpose:** brief branded transition, not a long wait.
- **Direction:** reduce visual noise; keep one calm identity cue (name/monogram + subtle motion) or simplified photo treatment.
- **Max duration:** 1200–1800ms preferred (or asset-driven). Avoid fixed long delay.
- **Motion:** subtle fade/scale only. No rapid image shuffle.
- **Accessibility:** respect reduced motion; no essential info locked behind loader.

### 5.2 Navbar — "Clean, lightweight, premium"
- **Purpose:** orientation and quick jumps.
- **Direction:** warm light surface, clear typography, understated active state.
- **Content:** brand + primary section links + language toggle.
- **Behavior:** fixed, anchor offset-safe, mobile menu accessible.

### 5.3 Hero — "Strong editorial identity"
- **Purpose:** immediate personal/professional introduction.
- **Direction:** dark editorial block with warm/cyan accent, strong name typography, short role statement, concise intro.
- **Primary CTA:** Download CV. **Secondary CTA:** Contact Me.
- **Visual:** profile photo as a crafted element (not generic avatar circle only); optional subtle technical motif.
- **Content rule:** intro shortened to a punchy value statement.

### 5.4 About — "Structured storytelling"
- **Purpose:** who Hafids is, education path, career direction.
- **Direction:** editorial split layout (narrative + timeline/facts), not three identical cards.
- **Content:** keep existing facts; improve scanability and hierarchy.
- **Mobile:** stack narrative then timeline.

### 5.5 Skills — "Technical visualization"
- **Purpose:** show practical capability areas.
- **Direction:** grouped technical domains (Networking/Linux/Tools) with clear labels.
- **Visualization:** simple, honest indicators (bars or structured proficiency labels). Avoid fake precision.
- **Tone:** technical and neat.

### 5.6 Certifications — "Elegant credential showcase"
- **Purpose:** prove learning and achievements.
- **Direction:** clean credential grid/list with image preview; metadata clear (issuer, year).
- **Behavior:** modal preview retained.
- **Improvement:** optional grouping/filter later; for Phase 03 prioritize layout clarity and consistent cards.

### 5.7 Projects — "Editorial case-study showcase"
- **Purpose:** strongest proof of applied skill.
- **Direction:** image-led project cards/case studies with title, summary, stack, and links.
- **Content requirement:** no invented links. If no link, show "Documentation pending" / hide demo CTA.
- **Visuals:** real screenshots/mockups; if unavailable, use honest neutral placeholder with project title (not random emoji banners).

### 5.8 Achievements — "Compact proof"
- **Purpose:** quick credibility markers.
- **Direction:** compact list/cards with strong iconography and concise text.
- **Avoid:** large repetitive cards with empty space.

### 5.9 Gallery — "Curated activity evidence"
- **Purpose:** human/activity proof (events, LKS, visits, classes).
- **Direction:** curated masonry/grid with calm overlay and clear lightbox.
- **Behavior:** "See more" works; provide "Show less" after expansion.
- **Accessibility:** keyboard + focus + dialog semantics.

### 5.10 Statistics — "Clean numerical hierarchy"
- **Purpose:** quick summary metrics.
- **Direction:** restrained number blocks; less visual weight than Projects/Certifications.
- **Rule:** keep numbers honest/contextual; avoid inflated or vague metrics.

### 5.11 Contact — "Professional, trustworthy"
- **Purpose:** make contacting easy.
- **Direction:** direct contact options first (email/WhatsApp/Instagram), form second.
- **Form rule:** only show success after real delivery. If no backend, use mailto/WhatsApp flow or clearly label as draft.
- **Fields:** name, email, message; visible labels; clear validation.

### 5.12 Footer — "Minimal closure"
- **Purpose:** close page with identity and secondary links.
- **Direction:** minimal, aligned with warm theme, small credit/social row.
- **Scroll-top:** conditional visibility, non-intrusive.

---

## 6. Interaction States

| Element | Default | Hover | Focus | Active | Disabled |
|---|---|---|---|---|---|
| Primary button | Accent solid | Darker accent + slight lift | 2px focus ring | Pressed/no lift | Reduced opacity, no pointer |
| Secondary button | Border/subtle | Border accent + text accent | Focus ring | Pressed | Muted |
| Nav link | Secondary text | Primary text | Focus ring | Accent indicator | n/a |
| Card (interactive) | Subtle border/shadow | Accent border + soft lift | Focus ring if focusable | Pressed | n/a |
| Input | Muted surface + border | Border stronger | Accent ring | n/a | Muted |
| Icon button | Muted | Accent | Focus ring | Pressed | Muted |

---

## 7. Content & Microcopy Rules

- Keep tone professional, clear, and humble-confident.
- Hero intro: 1–2 sentences, outcome/interest-focused.
- Project descriptions: problem/what was built + stack/context; avoid vague claims.
- CTAs: specific ("Download CV", "Contact Me", "View Certificate", "View Project").
- Do not use fake success states.
- Preserve EN/ID parity when editing copy.

---

## 8. Accessibility & Quality Checklist (Phase 03 gate)

- [ ] Anchor navigation lands below fixed navbar.
- [ ] Keyboard navigation works for nav, modals, lightbox, form.
- [ ] Focus visible on all interactive elements.
- [ ] Icon-only buttons have `aria-label`.
- [ ] Modal/lightbox uses dialog semantics and focus handling.
- [ ] Form inputs have associated labels.
- [ ] Images have meaningful alt text (decorative images empty alt).
- [ ] `prefers-reduced-motion` respected.
- [ ] No horizontal overflow at 320px.
- [ ] No fake submission success.

---

## 9. Implementation Plan for Phase 03 (no work done now)

1. Apply design tokens/utilities consistently in `index.css` and components.
2. Fix UX foundations: anchor offset verification, scroll-top visibility, nav accessibility.
3. Redesign Hero + Navbar + section heading system.
4. Redesign About/Skills/Certifications for editorial consistency.
5. Rebuild Projects as honest case-study showcase.
6. Refine Gallery/Achievements/Statistics/Contact/Footer.
7. Responsive + accessibility pass.
8. Final content/translation QA.

---

## 10. Open Items / Dependencies

- **Real project links/screenshots:** needed for Projects credibility (not invented).
- **Contact delivery method:** choose one (EmailJS/Formspree/backend/mailto-first) before claiming form sends.
- **Final CV filename/branding:** confirm preferred file naming.
- **Stats accuracy:** confirm whether numbers should remain or be replaced with verified facts.
# Design System Master File

> When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules override this file.

**Project:** Grace Advisory · **Updated:** 2026-12 · **Concept:** the annotated rulebook

The full reasoning is in [`docs/redesign/PLAN.md`](../../docs/redesign/PLAN.md). This file
is the short reference for building pages.

---

## Concept in one paragraph

Grace Advisory's job is reading dense regulation and telling clients what it means for
them. The site is set like an expert's annotated copy of the rules: a text column with a
**margin** for numbers and notes, **clause numbering** on long pages, **gold used as a
highlighter** on the one phrase that matters, and regulatory terms **glossed** in place.
Paper and ink, hairline rules, no ornament that doesn't carry meaning.

## Type

| Role | Face | Class |
|---|---|---|
| Display / H1 | Source Serif 4, opsz axis | `.t-display` (home), `.t-h1` (inner pages) |
| Section heading | Source Serif 4 | `.t-h2`, `.t-h3` |
| Lede | Source Serif 4 | `.t-lede` |
| Long-form body | Source Serif 4, 1.1875rem | `.prose-doc` |
| Interface, labels, short copy | IBM Plex Sans 400/500/600 | default `body` |
| Metadata | IBM Plex Sans, ink-3 | `.t-meta` |
| Margin numbers / labels | IBM Plex Sans 500, tabular | `.t-num` |

**Sentence case everywhere.** No tracked-out capitals for nav, buttons, labels or dates.
No forced `<br/>` in headings; let them wrap.

## Colour

| Token | Hex | Use | Contrast on paper |
|---|---|---|---|
| `paper` | `#F7F5F0` | Page | — |
| `paper-2` | `#EFECE4` | Inset bands, closing CTA | — |
| `paper-3` | `#E5E1D6` | Pressed / selected | — |
| `rule` | `#D9D4C7` | Hairlines | — |
| `field` | `#7C8196` | Form-control borders | 3.7:1 |
| `ink` | `#0E1530` | Text | 16.5:1 |
| `ink-2` | `#3A4160` | Secondary text | 9.2:1 |
| `ink-3` | `#5C6278` | Metadata | 5.5:1 |
| `navy` | `#182148` | Primary buttons, the one dark surface | — |
| `navy-deep` | `#0B1230` | Footer | — |
| `gold` | `#D29A1A` | Logo, highlighter edge, marks — **never text on paper** | 2.4:1 |
| `gold-ink` | `#875B08` | Gold-coloured text on paper | 5.5:1 |
| `highlight` | `#F4DC94` | `.hl` highlighter band | — |

Legacy token names (`ivory-*`, `navy-*`, `gold-*`, `ink-*`, `line`) still exist and map
onto these values. Prefer the semantic names in new code.

**Gold rules.** Use `.hl` at most once per screen. Gold appears as marks (rules, the
active nav underline, clause numbers in `gold-ink`), not as fills or gradients.

## Layout

- `.wrap` — 1240px container, 20/32/48px side padding.
- `.doc-grid` — single column on mobile; from `lg`, a 13rem margin column + text column.
- `DocSection` (`components/section.tsx`) — numbered section: number and note in the
  margin, heading, lede and content in the text column. Use for homepage and landing pages.
- `SectionHead` — label in the margin, heading in the text column, for sections whose
  content spans full width (pricing, FAQs).
- `Schedule` (`components/schedule.tsx`) — ruled term/explanation list. Use instead of a
  grid of identical cards.
- `PageHero` + `PageBody` — inner pages: breadcrumbs, H1 with margin note, then a serif
  article with an "On this page" contents list beside it (shown when there are 3+ H2s).
- Section rhythm: `.section-pad` (default), `.section-pad-sm`, `.section-pad-lg`.
  Alternate `paper` and `paper-2` bands with `border-rule` hairlines between them.

## Components

| Need | Use |
|---|---|
| Primary action | `.btn .btn-primary` (navy) — one per view |
| Secondary action | `.btn-ghost` (underlined text link with arrow) |
| Tertiary / boxed secondary | `.btn .btn-outline` (pricing tiers only) |
| Inline link | `.link` |
| Regulatory term | `<Gloss term="ASIC" />` — entries in `lib/glossary.ts` |
| Quoted rule + note | `AnnotatedExcerpt` (home hero) |
| FAQs | `FAQAccordion` + `FAQSchema` |
| Closing call to action | `CTABand` |

## Motion

Hover and focus transitions (150ms), the Services panel fade, accordion height, and the
route loading bar. Nothing animates on scroll, follows the cursor or moves on its own.
`prefers-reduced-motion` turns all of it off.

## Accessibility

- Body text AA or better (see table). Form-control borders ≥ 3:1.
- Visible focus: 2px navy outline, 3px offset (gold on the dark footer).
- Every section is `aria-labelledby` its heading. Glosses use `aria-describedby` with
  a `role="tooltip"`, open on hover, focus and tap, close on Escape.
- Touch targets ≥ 44px on mobile; the mobile menu traps focus and closes on navigation.

## Don't

- Stock photography, hexagon patterns, gradient meshes, glows, grain, parallax, custom
  cursors, magnetic buttons, marquees, scroll-reveal animations.
- Eyebrow + H2 + three-card grid as a default section shape.
- Gold text on paper (use `gold-ink`), or more than one highlighter per screen.
- Describing Grace Advisory as an ACL holder, or promising ASIC approval or timeframes.

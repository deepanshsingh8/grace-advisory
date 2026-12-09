# Grace Advisory redesign: plan

Branch: `claude/hopeful-babbage-h7bro5`. Nothing here is merged to `main` until it has been reviewed.

## 1. Why the current site reads as AI-generated

The site is accessible, fast and well built. The problem is that it was assembled from
the default parts of a "premium professional services" template, so it looks like
every other site built the same way. Specifically:

1. **Every section has the same composition.** Gold-rule eyebrow, serif H2 forced onto
   two lines, lede in a right-hand column, then a grid of cards. The homepage repeats
   this seven times. Sites a person designed change rhythm when the content changes.
2. **Ornament carries no meaning.** Hexagons appear in tiled backgrounds, bullets, card
   corners, photo corners, step badges and three rings spinning in the hero. Add
   radial gold glows, paper grain, gold gradient rules on every banner and gold corner
   triangles on photos. When everything is decorated, nothing stands out.
3. **The hero is the stock "luxury consultancy" hero.** Navy gradient, gold glow, serif
   headline with a gold half and an italic flourish word, a four-up credentials strip,
   and an abstract emblem on the right.
4. **The interactions are toys.** A custom gold cursor, magnetic buttons, cursor
   parallax on every layer, spotlight-following cards, an auto-scrolling marquee, and
   icons you can grab and fling around the page. None of it helps someone decide
   whether to trust a firm with their licence.
5. **The photos are generic stock images.** A pen on a document, an empty boardroom, a
   signature, each with a navy tint and a caption like "The room where it's done".
6. **The copy has machine rhythm.** Triads ("precision over volume, partnership over
   transaction"), "Trusted by leaders. Backed by results.", "X, not Y" constructions,
   and an em dash in nearly every sentence.
7. **The same regulator list appears four times** (hero emblem, credentials strip,
   trust strip, accreditation strip). Listing ASIC and AUSTRAC under "Accredited &
   operating across" also reads like borrowed client logos.
8. **Everything is set in small capitals.** Nav, buttons, eyebrows, marquee, dates,
   labels and links are all uppercase with wide tracking, so there's no hierarchy.
9. **The navigation follows the firm's structure, not the visitor's need.** Visitors
   have to learn "Pillar I / II / III". They actually arrive with a situation: "we
   need a licence", "Tranche 2 caught us", "we need an independent review".

## 2. The concept: the annotated rulebook

Grace's work is reading dense regulation (s912A, RG 105, the AML/CTF Act, the NCCP Act)
and turning it into something a business can run. The site already says so: *"We work
in the text of the rules — so you don't have to."*

So the site should look and behave like **a well-typeset regulatory document,
annotated by an expert**. That gives every visual device a reason to exist:

| Device | What it is | Why it's there |
|---|---|---|
| **The margin** | A narrow left column on every page holding clause numbers, short notes, and an "On this page" index on long pages | Statutes and briefs carry marginal notes. It's the signature layout device, and it replaces the hexagon decoration. |
| **Clause numbering** | Sections numbered 1, 2, 3; long-form headings numbered automatically | Real wayfinding. Replaces the faux "Pillar I / No. IV" numerals. |
| **Gold as the highlighter** | Gold stops being a glow and becomes the mark an expert makes on a page: a highlighter stroke on one key phrase, link underlines, focus. | Used rarely, so it means "this matters". |
| **The annotated excerpt** | The homepage hero shows a real line of law (s912A(1)(a) for AU, Code Standard 1 for NZ), highlighted, with Grace's plain-English note in the margin | This *is* the value proposition, shown rather than claimed. No stock photo or emblem needed. |
| **Glossed citations** | Regulator names and guides (ASIC, RG 105…) can be tapped or hovered to show a one-line plain-English explanation | Non-specialist visitors learn what the terms mean. It shows the "translation" service working on the page. |
| **Paper and ink** | Warm paper background, navy ink, hairline rules. Flat colour: no gradients, glows or grain. | Feels like a document of record. |
| **The hexagon returns to the logo** | It appears only in the logo and favicon | A logo is stronger when it isn't wallpaper. |

## 3. Design system

**Type.** EB Garamond + Lato → **Source Serif 4** (display and long-form reading, with
optical sizing) + **IBM Plex Sans** (interface, labels, short copy). Source Serif at
display sizes is sturdier and more institutional than Garamond. Plex is rational and
precise without looking like a tech start-up. Neither is a default AI pairing.
Sentence case everywhere; no more tracked-out capitals for nav, buttons or labels.

**Colour.** Same brand navy and gold, used in different proportions:

| Token | Value | Use |
|---|---|---|
| paper | `#F7F5F0` | Page background |
| paper-2 | `#EFECE4` | Inset bands, closing CTA |
| rule | `#D9D4C7` | Hairlines |
| ink | `#0E1530` | Text |
| ink-2 / ink-3 | `#3A4160` / `#5C6278` | Secondary / tertiary text (both pass WCAG AA on paper) |
| navy | `#182148` | Primary buttons, footer, the one dark surface |
| gold | `#D29A1A` | Logo, highlighter, marks |
| gold-ink | `#875B08` | Gold text on paper (AA) |

The existing Tailwind token names (`ivory-*`, `navy-*`, `gold-*`, `ink-*`, `line`) are
kept and remapped to these values, so pages not rewritten in this pass still match.

**Grid.** 1240px container with a 13rem margin column on desktop. On mobile the margin
notes fold inline.

**Motion.** Hover and focus transitions (150ms), nav panel fade, accordion height.
Nothing animates on scroll, follows the cursor or moves on its own.

## 4. Information architecture changes

- **Header.** Four dropdowns plus two links become **Services** (one panel showing every
  practice and page as a table of contents), Pricing, Insights, About, the phone
  number, and one "Book a consultation" button. The full nav then fits from 1024px
  wide instead of 1280px.
- **Homepage.**
  1. Hero: brand line, plain lede, CTA + phone, and the annotated excerpt.
  2. **Where are you starting from?** Situations written in the client's words, each
     linking to the right service page or a pre-filled enquiry.
  3. **Practice areas** as an index: practice, regulator (glossed), who it's for, every
     service.
  4. **How an engagement runs**: the five steps, each with *what you receive*.
  5. **Record**: the existing figures and award, plus the statement of intent.
  6. **Insights** as a list of articles, without stock photos.
  7. Closing invitation, then the footer.
  Removed: marquee, trust strip, accreditation strip, hero emblem, approach photo.
- **Inner pages.** Breadcrumbs replace the "Pillar I" eyebrow. No hero photos. Long pages
  get numbered headings and a sticky "On this page" index in the margin. Body copy is
  set in serif at a comfortable reading size.

## 5. Phases

**Phase 1: this branch (done for review)**
- Foundation: tokens, fonts, global styles. Gimmicks removed (cursor, magnetic buttons,
  parallax, spotlight, doodle field, marquee, scroll reveals, grain, mesh gradients).
- Global chrome: header + Services panel, mobile menu, footer, closing CTA.
- Homepage rebuilt (AU and NZ).
- Templates: page hero + breadcrumbs, long-form body + margin index, FAQ, pricing,
  project pricing, contact, service lists. All ~40 pages inherit these.
- Custom pages tidied: services, credit-licensing landing, team, partners, training,
  life insurance, AML sector grid.
- Separate build folders for the AU and NZ dev servers, so both run side by side.

**Phase 2: after your review**
- Real photography, if any (the office, the team at work). No more stock.
- Copy pass to remove the remaining machine rhythm in inner-page text.
- Glossed citations inside long-form articles (RG 105, RG 206, Part A/B…).
- Blog article template: reading time, related articles, author line.
- Open Graph image in the new style (`/brand/og-image.png` is referenced but missing).
- An SVG version of the logo: the PNG is soft at retina sizes.

**Phase 3: before going live**
- Regulatory review of every new line of copy (see section 6).
- Lighthouse and accessibility pass on the preview deployment.
- Merge to `main`; both Vercel projects redeploy.

## 6. Needs your decision or a check

1. **The quoted law.** The hero quotes Corporations Act s912A(1)(a) (AU) and Code of
   Professional Conduct for Financial Advice Services, Standard 1 (NZ). Both should be
   checked by Raj before going live, per the repo's regulatory-copy rule.
2. **Glosses.** One-line explanations of ASIC, AUSTRAC, FMA, RG 105 and RG 206 live in
   `lib/glossary.ts`. Same review applies.
3. **The figures.** "100+ engagements" and "15+ years" are carried over unchanged.
   Please confirm they're accurate.
4. **A person on the site.** A boutique advisory mostly sells its people, and a named
   principal is the strongest trust signal it can show. Raj's profile was removed in
   June, so I have *not* put it back. If that was about the content rather than the
   idea, a short principal section is the single biggest credibility upgrade available.
5. **Typefaces.** If you'd rather keep EB Garamond for continuity, it's a two-line change
   in `app/layout.tsx`.
6. **Small copy changes made along the way.** Wording is otherwise unchanged; these are
   the exceptions, for a quick read:
   - Track record: "Senior counsel" → "Senior experience". In Australia "Senior Counsel"
     is a barrister's title, so the old line could be read as a claim.
   - The homepage "Phase 1 & 2" figure is gone, and the AML sector section is now titled
     "Sectors we advise" rather than "Qualified to consult for Phase 1 & 2 entities"
     (Australia now talks about Tranche 2, not phases).
   - Our team: the "Full / Strong / Deep" labels posing as statistics are removed; the
     sentences under them stay.
   - Contact: a three-step "What happens next" list, taken from the scoping-call and
     engagement-letter wording already in the pricing FAQ.
   - The credit FAQ heading no longer lower-cases acronyms ("acl applications").
7. **Photography.** All stock photos are gone. Real photos of the people or the office
   would be welcome back in Phase 2; stock images would not.

## 7. How to review

```bash
git fetch origin claude/hopeful-babbage-h7bro5
git checkout claude/hopeful-babbage-h7bro5
npm install
npm run dev       # AU — http://localhost:3000
npm run dev:nz    # NZ — http://localhost:3001 (can run at the same time)
```

Pages worth checking: `/`, `/services`, `/afsl`, `/afsl/application`,
`/credit-licensing`, `/pricing`, `/contact`, `/our-team`,
`/blog/tranche-2-aml-ctf-reforms-australia-2026`, and on NZ `/`, `/licensing`,
`/aml-cft`. Things to try: open **Services** in the header, hover or tap a dotted
term such as "ASIC", resize to phone width and open **Menu**.

**Checked on this branch:** `npm run typecheck`, `npm run build` and `npm run build:nz`
all pass. Pages render without horizontal scroll at 390px. Keyboard use works for the
Services panel, mobile menu (focus trapped, Escape closes), FAQs, glossed terms and the
contact form (an empty submit moves focus to the first invalid field). Text colours
pass WCAG AA (see `design-system/grace-advisory/MASTER.md`).

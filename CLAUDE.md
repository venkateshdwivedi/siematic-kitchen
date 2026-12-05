# House rules — web builds (SHOWCASE mode)

This is a flagship/portfolio build. It is allowed more motion than a standard build,
but every hard limit below still holds. The animation set is a menu of choices,
not a licence to animate everything.

## Before writing any UI code

Do not write code until these four exist, written into the project as DIRECTION.md:

1. Three real reference URLs, with one clause each on the single thing being borrowed.
2. One sentence on what this site feels like, using no adjective that could describe
   another company. "Premium", "modern", "clean", "sleek" are banned here.
3. A named display typeface, a named body typeface, and five hex values.
4. One signature move — the thing a visitor would describe to someone else.
   In showcase mode this is usually the interactive piece (e.g. the scroll-scrubbed
   3D kitchen build), not a static motif.

If the brief is too thin to fill this in, stop and ask. Do not start anyway.

## Hard bans (design)

- Display typeface: never Inter, Roboto, Arial, Helvetica, Open Sans, Montserrat,
  Poppins, Playfair Display, or a bare system-ui stack.
- No purple-to-blue or purple-to-pink gradients. No #6366f1 / #8b5cf6 / #a855f7
  as accent colours.
- No three-column grid of equal rounded cards with icon-title-paragraph.
- No centred hero with eyebrow label, two-line headline, muted subhead, twin buttons.
- No lorem ipsum, no invented testimonials, no fabricated metrics, no invented logos
  of real companies. Leave a labelled gap and ask.

## Hard bans (structure) — these are the strongest AI-generation tells

- No lead-capture form in the hero section. The hero's only job is to make the visitor
  understand and feel the business. The form goes in its own section after the visitor
  has seen proof of value (after photos, 3D build, or product showcase).
- No systematic section eyebrow labels (▲▲ MAKING, ▲▲ PROCESS, etc.). If a section
  needs a label to make sense, the section itself is not clear enough. Use colour
  shifts, density changes, or layout differences to separate sections instead.
- No uniform grid for unlike content. Four products are not the same — do not present
  them in identical containers. The layout follows the content: more photos get more
  space, the most important item gets the most real estate.
- No numbered index rows (01, 02, 03, 04) for products or services. This is a
  2023–2025 design cliche. Present each product differently based on what content
  exists for it (photos, descriptions, 3D model).
- No four-column (or three-column) equal process/steps grid. Show the process as
  something specific to the business — a visual timeline, an annotated photo, or a
  transformation sequence — not as equal boxes with titles and descriptions.

## Layout rhythm

The page must not have uniform density. Plan at least:
- One section that is dramatically sparse (a single line of text with generous space,
  or a full-bleed photo with no margins).
- One section that is packed (tight spacing, dense content).
- At least one typographic moment: one phrase at 3-5x the normal heading size,
  spanning the full viewport width.

No two sections should share the same layout structure. If you have used a ruled-row
layout for one section, do not use it for another. Force a different layout each time.

## Proof sections scale to real content

- 1 review: show it as an inline callout, not a full-width cinematic section.
- 2-5 reviews: a modest section with the reviews and the Google rating.
- 6+ reviews: a dedicated section with a carousel or grid.
- 1-3 photos: use them large, individually placed.
- 4-8 photos: a gallery or horizontal scroll.
- Never over-dramatise thin content. A single review in a full-width dark section
  with a large "5.0" number is a template tell.

## Typography scale (MANDATORY)

Every page must use this scale. Do not guess sizes.

Display (the named display typeface from DIRECTION.md):
- Hero headline: `clamp(56px, 9vw, 130px)`
- Section headlines: `clamp(44px, 7vw, 96px)`
- Giant numbers or single-word statements: `clamp(72px, 14vw, 200px)`
- Sub-headlines: `clamp(36px, 5vw, 64px)`

Body (the named body typeface from DIRECTION.md):
- Body text: `18px`, line-height `1.7`
- Labels/eyebrows: `14px`, letter-spacing `0.08em`, uppercase
- Lead paragraphs: `clamp(18px, 2.5vw, 24px)`

If a heading does not look dramatically large at desktop width, it is too small.
The typographic moment (see Layout rhythm) must use the giant number scale or larger.

## Colour-block storytelling (MANDATORY)

No two adjacent sections may have the same background colour.
The five hex values in DIRECTION.md are the minimum. Add 1-2 more from the same
family for section variety — e.g. a slightly different dark, a warm sand vs a cool
cream, or one surprise colour that appears in only ONE section.

Each section's background colour IS the section transition. No colour fades between
sections. Hard colour cuts create the "turning a page" feeling.

Plan the background sequence before writing any HTML. Write it out:
Section 1: [colour] | Section 2: [colour] | Section 3: [colour] ...
No two adjacent may match.

## Animation — READ ANIMATION-KIT.md IF IT EXISTS, OTHERWISE USE THIS

Stop. If the file ANIMATION-KIT.md exists in this project folder, open it now and
follow it instead of this section. It has the full animation specification.

If ANIMATION-KIT.md does not exist, use the showcase animation set below.

### Spine — this showcase site gets all of these
1. Smooth scroll with Lenis. Desktop ON; phone OFF or very light.
   Feature-detect and respect prefers-reduced-motion.
2. The scroll-scrubbed 3D build (kitchen/sofa/chair), pinned to the viewport with
   a progress rail. This is the main signature. Keep and polish it.
3. Staged heading reveals: section headings clip up once on enter (transform + opacity
   only). NOT on every element — only on section headings.
4. Number count-ups (real numbers from listing/client) — count when scrolled into view.
   ONLY with real numbers. No invented metrics.

### One wow effect
5. Clip-path photo reveal: ONE section where a finished-room photo wipes in on scroll
   as the section enters. One photo, one reveal, nothing else moves.

### Polish — desktop only
6. A thin scroll-progress bar at the top of the page.
7. Header shrinks on scroll-down (transform/opacity only).

ALL SEVEN of the above must be implemented. This is not a pick-list — implement ALL.

### What stays OFF
- No parallax (the pinned section is enough weight).
- No before/after drag slider (unless real before photos exist).
- No horizontal pinned gallery (unless 8+ strong photos exist).
- No cursor trails, marquees, breathing elements, drag carousels.
- No fade-and-slide-up on every section. No hover-lift on every card.

### Performance budget (NON-NEGOTIABLE)
- Animate transform and opacity only. Never animate width/height/top/left/box-shadow/
  filter on scroll.
- Respect prefers-reduced-motion: reduced = show the final state, no scrubbing, no reveals.
- Lazy-init anything heavy (IntersectionObserver). The 3D scene and any scroll library
  load only when needed.
- One animation library stack only: GSAP + ScrollTrigger (+ Lenis for smooth scroll).
  One Three.js scene. No second animation or carousel library.
- Phone gets a reduced set: smooth scroll off or light, fewer heading reveals, 3D at a
  lower pixel ratio, cursor-based effects desktop-only.
- Target a smooth feel on a mid-range phone; if an effect stutters there, cut it.
- Use CDN script tags (not npm/import). These are plain HTML builds:
  GSAP 3.12.5, ScrollTrigger, Three.js 0.160.0, Lenis 1.1.18.
- ScrollTrigger pinning: always use `pinType: 'transform'` to prevent layout shift.

## Hard bans (motion) — these kill speed or conversions

- No full-screen loading screen / preloader. It delays the call button.
- No scroll-jacking or hard section snap that fights the user.
- No WebGL particle / fluid / shader backgrounds. No autoplaying video hero.
- No scrolling marquees, infinite drag carousels, breathing blobs, or cursor trails.
- Never animate on every section or every element.

## The page must not go flat

If the first half has a 3D scene or scroll animation and the second half is entirely
static, the page feels like it ran out of budget. The finish picker on wardrobes and
any other click-based interactions in the lower half count toward this. Plan at least
one small interactive element after the last pinned section.

## Never negotiable

- Body text renders in the initial HTML. Never hide copy behind a scroll animation.
- Keyboard reachable, visible focus states, headings in order, alt text written.
- Contrast meets WCAG AA.
- Images have explicit dimensions. No layout shift (CLS ~0).
- Works at 320px wide.

## Build one page first

Never generate a multi-page site in one pass. Build the homepage alone, open it in a
browser, and revise it at least three times before applying the system to other pages.

## Do not claim it is done

Open it in a browser, check mobile and desktop widths, scroll the whole page, tab
through it, read the console. In showcase mode also: toggle prefers-reduced-motion and
confirm the page is fully usable with motion off, and confirm no layout shift. Report
what you actually saw.

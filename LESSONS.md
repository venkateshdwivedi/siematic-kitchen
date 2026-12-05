# Lessons from earlier builds

## Keep exactly as is (proven on a real phone)
- Header: `.top{position:sticky}`. Do NOT switch it to position:fixed.
- Call bar: position:fixed bottom + the visualViewport script that keeps it on the
  visible bottom edge. Do NOT remove that script.
- Do NOT add ScrollTrigger.config({ignoreMobileResize:true}).
These were "improved" once and broke on a real phone; reverting fixed it.
Browser-pane tests passed both times, so only a real phone shows this.
- Changing only the colour variables inside the header/bar CSS is fine.
Adding Lenis must not touch the call-bar visualViewport script; test the bar on a real phone.

## Photos
- Use only photos uploaded by the business's own Google profile. In the Maps photo viewer,
  an owner upload shows a "View <business name>'s profile" link (a /maps/contrib/ link).
  A photo credited to a customer's name: skip it, even if that customer posted most photos.
- The limited Maps view loads about 10 items. That's fine; say how many of the total you saw.
- Flag possible 3D renders (PNG, perfect lighting, nothing real through windows). If unsure,
  say so in DIRECTION.md and list it as a question for the client.
- Mid-install photos (protective film, tools or bags on floor) are useful: caption them honestly.
- Crop out phone watermarks and identifiable people; list the crop as a client question.
- Furniture in a photo may be bought, not made by them (sofas, lamps, art): caption only what
  they made, and ask.
- Export as .webp in img/ with explicit width/height. Portraits 900x1125, strip 700x875.
- Make img/og-image.jpg (1200x630) from one owner photo.
- If NO owner photo shows an interior, use a labelled "photo to come" gap and let the 3D
  build carry it; don't fake one.

## Reviews & facts
- Quote short, exact lines from Google reviews; first name + initial. Keep their spelling.
- Thin listings happen (few reviews, no hours, no website). Show it honestly:
  "4.7 from 15 Google reviews", "Hours not listed yet. Please call before visiting."
  Never pad with invented reviews or a fake hours line.
- Anything not on the listing goes under "Labelled gaps": WhatsApp, Instagram, owner name,
  years in business, brands, warranty, prices, free site visit, showroom vs office, areas
  served, job durations.
- If the listing spelling and the Hindi/Devanagari name disagree, or the name looks like
  keywords, put "which name to use" in the gaps list.
- Don't put the Google rating into schema aggregateRating. No openingHours if none listed.

## Colours and finishes
- Take the five site colours and the 3D finishes from the client's own photos.
- Photo colours sample dark/grey: set swatch hexes by eye and record the measured value
  next to them in DIRECTION.md.
- If no owner photo shows a kitchen, don't fake one: use a labelled "photo to come" gap.

## Layout fixes already learned
- A hero photo pushes the quote form a full screen down on phones: hide it under 900px
  and show it further down the page instead (a .narrow-only copy in a strip).
- Focus outline must stay visible on dark sections too.
- 3D marble veins stay faint (alpha <= .4) or they look like cracks.
- At 320px the brand name must not wrap; shrink it.
- h1: use text-wrap:balance so no single word sits alone on a line.
- Short screens while the build section is held on screen during scroll:
  desktop <=880px tall -> hide the build sub-line;
  phone <=700px tall -> hide the build section label and set the build h2 to 22px.

## Design lessons from the Harsiddhi audit

These are the structural problems that made a client say the mockup looked AI-generated.
Every new build must avoid all of them. These are ALSO enforced in CLAUDE.md but
listed here for reference.

### Hero section
The hero must NOT contain a form. The hero's job is to make the visitor feel the business.
Put the form after the visitor has seen proof of value — after photos or the 3D build.
The hero should be a full-width moment: a dramatic headline at large scale over a photo
or colour block.

### Section separation
Do NOT use systematic eyebrow labels. Use colour shifts, layout changes, or density
changes to separate sections. Each section should be visually distinct enough without a label.

### Product/service presentation
Do NOT present all products in identical containers. Present each product differently
based on what content exists. The layout follows the content.

### Process/steps
Do NOT use equal columns for process steps. Show the process as a visual metaphor
specific to the business: a transformation sequence, an annotated photo, a timeline.

### Page rhythm
The page must NOT have uniform density. At least one sparse section, one dense section,
one heading at 3-5x normal size spanning the viewport width.

### Proof sections
Scale the design to the content volume. Never over-dramatise thin content.

### No flat second half
If the first half has animation, the second half must have at least one interactive element.

### Section uniqueness
No two sections should share the same layout structure. Force variety.

## Borrowed from Eat Move Rest (reference, apply selectively)
- Colour-block storytelling: each section gets its own background colour from the palette.
  No colour fades. Hard cuts between sections.
- Dramatic type scale: at least one word or phrase fills the viewport width.
- Mixed layouts: no two sections share a structure.

Do NOT borrow: scrolling marquees, breathing circle, drag carousel, loading screen.

## GSAP pinning CLS fix (CRITICAL)
When using ScrollTrigger pin on a section, ALWAYS use:
```js
scrollTrigger: {
  pin: true,
  pinType: 'transform',  // <-- ALWAYS THIS, NEVER 'fixed'
}
```
`pinType: 'fixed'` causes layout shift (CLS ~2.0). `pinType: 'transform'` measures CLS ~0.0001.

## Must look different from earlier sites
<!-- UPDATE THIS LIST for each new project -->
- Bhumi: Fraunces + Instrument Sans; cream #F4EEE2, teal #123F3A, saffron #B5461B;
  plywood-edge motif; "Kitchens built to your walls, not a catalogue."
- Mangesh: Bricolage Grotesque + Figtree; marble #F1F0EC, taupe #4E443E, petrol #1D5870,
  amber #F3C975; LED-strip motif; "Bare walls in. A finished home out."
- Harsiddhi: Young Serif + Hanken Grotesk; chalk #EDF0EA, sage #CFDAD2, walnut #2B1D16,
  rose #8C3A45, navy #233041; chevron-seam motif; "Measured once. Fitted room by room."
- Living Space: Big Shoulders Display + Public Sans; slate #141A1E, concrete #DFE1DE,
  cognac #9B4A22, oxblood #5E2230, chrome #9AA3A6; twin-needle stitch-seam motif.
- Home Design: [add after build]
- DreamHouzz: Cormorant Garamond + Libre Franklin; charcoal #1A1A1A, gold #D4A843,
  cream #F5F0E8, brass #A8894A, graphite #2A2A2A; brass reveal hairline motif.

New site needs its own display + body fonts, five new hex values, its own static motif,
its own headline, and a finish set taken from its own photos.

PLUS every other site in the parent folder (../**/index.html): read each one's Google Fonts
link, :root colours and h1 with one grep, and differ from all of them. Also the copied site.

## Previous client's details (search for these before saying done)
Before editing, read the copied index.html and note the previous client's name,
Devanagari name, phone (all formats), area, PIN code and reviewer names.
Search for every one of them at the end; none may remain in index.html or apps-script.gs.

## Checks before saying done
1. 1366x800, 375x812 and 320x640: scroll top to bottom each.
2. Tab through once; read the console (no errors).
3. prefers-reduced-motion ON: page fully usable, no scrubbing, no reveals, no broken layout.
4. Submit the form in preview mode (empty once, then filled).
5. No sideways scroll at any width; no layout shift.
6. At the end of the pinned build, step 05 and its text sit above the call bar.
7. Search for the previous client's details (list above).
8. Then test on a real phone over Wi-Fi: smooth-scroll feel, the call bar, battery/heat.

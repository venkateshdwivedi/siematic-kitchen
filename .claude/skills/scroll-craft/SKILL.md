---
description: "Scroll-driven animations and motion design using GSAP ScrollTrigger and Lenis smooth scroll. Use when building any scroll-based animation, parallax, pinning, scrubbing, reveal, or smooth scroll effect."
---

# Scroll Craft — Animation Implementation (Plain HTML / CDN builds)

## When this skill activates

Any time the task involves: scroll animation, parallax, pin a section, scrub animation,
reveal on scroll, smooth scrolling, scroll-driven motion, GSAP, ScrollTrigger, Lenis.

## IMPORTANT: Check for ANIMATION-KIT.md first

If a file called ANIMATION-KIT.md (or ANIMATION-KIT-NEW.md) exists in the project root,
READ IT FIRST. It contains the project-specific animation specification and overrides
any defaults in this skill. Implement ALL patterns listed there, not just one.

## Stack (CDN only — no npm, no imports)

These are plain HTML single-page builds. Load everything from CDN script tags.

### GSAP + ScrollTrigger (the first choice for all scroll animation)
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
```

### Lenis (smooth scroll — desktop only)
```html
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"></script>
```

### Three.js (3D build scene)
```html
<script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
```

All code goes in an IIFE inside a `<script>` tag at the bottom of the HTML:
```html
<script>
(function() {
  'use strict';
  gsap.registerPlugin(ScrollTrigger);

  // All animation code here
})();
</script>
```

Do NOT use: `import`, `require`, `npm install`, ES module syntax, or framework patterns.

## How many animations to build

Implement ALL patterns listed in CLAUDE.md's animation section or in ANIMATION-KIT.md.
This is NOT "pick one." A showcase site gets the full spine:

1. Lenis smooth scroll (desktop on, phone off)
2. 3D scroll-scrubbed build (pinned, progress rail, finish picker)
3. Heading reveals (clip up on enter, section headings only)
4. Number count-ups (real numbers only)
5. Clip-path photo reveal (one section, one photo)
6. Scroll progress bar (thin, top of page)
7. Header shrink on scroll-down

ALL SEVEN must be present and working.

## Rules — always follow

1. **Only animate `transform` and `opacity`.** Never animate width, height, top, left,
   margin, padding, border-radius, or box-shadow on scroll — they cause layout recalc.

2. **Respect reduced motion:**
   ```js
   var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if (prefersReduced) {
     gsap.set('.animated-element', { opacity: 1, y: 0 });
     // Skip all scroll animations, show final state
   }
   ```

3. **Never hide readable text behind scroll progress.** Body copy must be visible
   in the initial render. Animation can enhance how someone arrives at it, but
   the content must be there if ScrollTrigger fails to load.

4. **Always set explicit `start` and `end`.** Never rely on ScrollTrigger defaults.

5. **Always use `pinType: 'transform'` for pinned sections:**
   ```js
   ScrollTrigger.create({
     trigger: '.build-section',
     pin: true,
     pinType: 'transform',  // NEVER 'fixed' — causes CLS ~2.0
     start: 'top top',
     end: '+=300%',
     scrub: 1
   });
   ```
   This is non-negotiable. `pinType: 'fixed'` causes layout shift.

6. **Test at 320px width.** Pin heights and scrub distances often break on small screens.
   Use `ScrollTrigger.matchMedia` to adjust or disable on mobile:
   ```js
   ScrollTrigger.matchMedia({
     '(min-width: 768px)': function() {
       // desktop animations here
     },
     '(max-width: 767px)': function() {
       // simpler or no animations for mobile
     }
   });
   ```

7. **`scrub: true` vs `scrub: <number>`:** `true` = instant (follows scroll exactly).
   A number like `scrub: 1` adds smoothing (1 second lag). Use `true` for progress
   indicators and line-draws. Use `0.5`-`1` for content reveals so they feel weighted.

## Lenis setup (plain HTML)

```js
// Desktop only — phone gets native scroll
var isDesktop = window.matchMedia('(min-width: 768px)').matches;
var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (isDesktop && !prefersReduced) {
  var lenis = new Lenis({
    duration: 1.2,
    easing: function(t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    orientation: 'vertical',
    smoothWheel: true
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function(time) { lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
}
```

## Heading reveal pattern

```js
document.querySelectorAll('.section-heading').forEach(function(heading) {
  gsap.from(heading, {
    y: 60,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: heading,
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });
});
```

Apply ONLY to section headings. NOT to every element.

## Number count-up pattern

```js
document.querySelectorAll('[data-count]').forEach(function(el) {
  var target = parseFloat(el.getAttribute('data-count'));
  var obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration: 1.5,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    onUpdate: function() {
      el.textContent = Number.isInteger(target) ? Math.round(obj.val) : obj.val.toFixed(1);
    }
  });
});
```

## Clip-path photo reveal pattern

```js
gsap.from('.reveal-photo', {
  clipPath: 'inset(0 100% 0 0)',
  duration: 1.2,
  ease: 'power2.inOut',
  scrollTrigger: {
    trigger: '.reveal-section',
    start: 'top 60%',
    toggleActions: 'play none none none'
  }
});
```

ONE photo, ONE section. Not on every image.

## Scroll progress bar

```js
gsap.to('.scroll-progress', {
  scaleX: 1,
  ease: 'none',
  scrollTrigger: {
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    scrub: true
  }
});
```

CSS for progress bar:
```css
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(0);
  z-index: 9999;
}
```

## Header shrink on scroll

```js
ScrollTrigger.create({
  start: 'top -80',
  onUpdate: function(self) {
    var header = document.querySelector('.top');
    if (self.direction === 1) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});
```

## Phone rules

- Lenis: OFF on phones (max-width: 767px)
- 3D scene: lower pixel ratio (`renderer.setPixelRatio(1)` on phone vs `window.devicePixelRatio` on desktop)
- Heading reveals: keep but fewer (only major headings)
- Cursor-based effects: desktop only
- If any effect stutters on a mid-range phone, cut it

## Common mistakes to avoid

- Do NOT use `import` or `require` — these are CDN builds
- Do NOT use `npm install` — link scripts from CDN
- Do NOT use React/Svelte/Vue patterns — these are plain HTML
- Do NOT use `pinType: 'fixed'` — always `'transform'`
- Do NOT animate only one thing and leave the rest static — implement ALL seven patterns
- Do NOT use CSS scroll-driven animations as the first choice — GSAP ScrollTrigger is
  the first choice for these builds (better browser support, more control)

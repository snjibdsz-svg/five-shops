# Five shops, five websites

**Live: https://snjibdsz-svg.github.io/five-shops/**

Spec work for five businesses in India whose Google Maps listing has no website. Each site is a single hand-written page: HTML, CSS, and a few lines of JavaScript. No framework, no build step, no stock photography, no analytics.

Open `index.html` for the hub, or each folder directly:

| # | Business | City | Direction |
|---|---|---|---|
| 01 | [Nahoum & Sons](nahoum/) | Kolkata | Letterpress trade catalogue for a confectioner founded in 1902 |
| 02 | [Surya Book House](surya/) | Kochi | Malayalam set at poster scale; the shelf is type, not photography |
| 03 | [Clay7Studio](clay7/) | Pune | Ceramicist's spec sheet with a cup drawn in section |
| 04 | [Indore Dance House](dancehouse/) | Indore | Gig poster with a running order and a working timetable |
| 05 | [Shri Shiv Shakti Ayurveda](ayurveda/) | Lucknow | Dispensary chart and a prakriti check that refuses to diagnose |

Run it: `python3 -m http.server 8099` in this folder, then open `http://127.0.0.1:8099/`.

## What is real, and what is not

Real, from each business's public Google listing: name, address, phone, rating, closing time, the "women-owned" / "LGBTQ+ friendly" attributes, and the absence of a website. The source record is in `_qa/research.md`.

Marked indicative in the pages themselves: class lengths and batch size (Clay7), the weekly timetable (Indore Dance House), treatment durations (Ayurveda). Not invented anywhere: prices, testimonials, awards, review counts, staff names. Where a price would go, the page says "fees on enquiry" and puts the real phone number beside it.

Forms do not post to a server. They validate, then open WhatsApp with the message pre-written, which is a real action for a shop that answers its phone.

## The rules these were built to

Drawn from the design skills the brief named, read at source rather than summarised:

- **Hallmark (Nutlope)** — the floor: every colour and font through a token declared at `:root`; never `transition: all`; never animate width/height/top/left; `overflow-x: clip` on html and body; `:focus-visible` on every interactive element; a `prefers-reduced-motion` branch for every animation; content visible with scripting off; no invented metric, testimonial or logo wall; no eyebrow labels in tracked capitals; one idea per screen; the hero's headline, sentence and action visible at 1280×800.
- **Vercel Web Interface Guidelines** — semantic elements before ARIA, labels on every control, `alt` or `aria-hidden`, `aria-live` for async updates, explicit image dimensions, `text-wrap: balance` on headings, tabular figures for numbers, no `outline: none` without a replacement, pause controls for motion over five seconds.
- **Emil Kowalski, design engineering** — the animation decision order: does it need to move at all, what is it for, which easing, how fast. Custom curves (`cubic-bezier(0.23, 1, 0.32, 1)`), UI motion under 300ms, `ease-out` for entrances, press feedback at `scale(0.97)`, nothing animated on keyboard-initiated actions.
- **Make interfaces feel better (Krehel)** — concentric radii, optical over geometric alignment, shadows for elevation and borders for structure, 44px hit areas on touch, tabular numerals, one `currentColor` icon per state, motion restraint.
- **Anthropic frontend design** — ground the design in the subject's material; avoid the tells: warm cream plus serif plus terracotta, near-black plus acid accent, identical rounded cards, eyebrow labels, middle-dot meta strings, arrows glued to link text.
- **Impeccable** — the brief wins over taste; ambition scaled to the surface's mode (persuade vs operate vs read); verify by looking at the rendered result at the size it ships.
- **UI/UX Pro Max** — consulted for pairings and UX rules; its palette and pattern defaults (funnel layouts, `#2563EB`, claymorphism) were rejected as exactly the generic output the other skills exist to prevent. That rejection is the honest use of it.

## Verification actually run

- `_qa/check.py` — static audit of all five: one `h1` per page, no heading jumps, labels on every input, names on every link and button, `rel="noopener"` on new tabs, no hex outside tokens, no `100vw`, no `transition: all`, reduced-motion and focus-visible present. Result: **no failures**.
- Rendered contrast sweep in Chromium over every text node, with canvas-normalised colours and composited backgrounds: **0 failures at WCAG AA** (4.5:1 body, 3:1 large) on all six pages after fixing the Saffron button, the orange spine, the footer mark, the turmeric Devanagari and three grey notes.
- Layout at 1440 / 768 / 375: `scrollWidth === innerWidth` on every page — no horizontal overflow, no clipped text containers.
- Tap targets at 375: nav links and buttons at 44px+; only the skip link stays smaller, by design.
- Interaction tests in the browser: the prakriti check scores and reports; the Clay7 stage tabs swap the drawing and `aria-pressed`; the ticker pauses via its button and stops entirely under reduced motion; the Surya form blocks empty submits, moves focus to the first error, then builds a correct `wa.me` URL.
- Console: no errors or unhandled rejections on any page.
- Keyboard: Tab reaches the first nav link with a 2px oxblood ring at 3px offset, `:focus-visible` matching.

## What is not verified

- Real-world rendering on Safari and Firefox, and on low-end Android hardware.
- Lighthouse scores. Page weight is 9–15 KB of CSS and under 3 KB of JS, fonts are the only third-party request, and there is no image payload, but that is an argument, not a measurement.
- Whether the businesses want a website, or would approve this copy. These are design studies, and each footer says so.

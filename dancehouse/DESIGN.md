# Indore Dance House — design contract

Surface: one page for a dance school above a mall in Vijay Nagar. Mode: Persuade, action = book a trial.
Job: make a 19-year-old in Indore feel the room before they call, and make the timetable legible enough to actually plan around.

## Direction
A gig poster pasted on a wall, not a "dance academy" page with stock photos of silhouettes. Three inks only: black, bone, signal red. Type does the dancing: Anton capitals at poster scale, one line knocked out to outline, a running order ticker like a club bill.

Named anti-reference: purple gradient, bokeh dancer photo, "Unleash your passion" headline, three icon cards.

## Tokens
- black #0d0d0c, ink #171715, bone #f2efe6, bone-dim #b8b3a7, red #e8402a, rule #2e2e2a
- type: Anton (display, single weight, capitals), Archivo (text 400/500/600). Two families.
- scale: 12 / 14 / 16 / 18 / 24 / 34 / 52 / clamp(64, 13vw, 176)
- space: 4 8 12 18 28 44 72 104
- radius: 0.
- motion: ticker 42s linear, one hero entrance (type slides up in 3 staggered lines), press .97. Nothing else animates on scroll.

## Layout
Poster grid: the headline is allowed to run edge to edge and to overflow its column optically (negative left margin on the first letter only). Timetable is a real 7-column table with hairlines, readable at 375 as a stacked list of days.

## Signature
The running order: a bill-style ticker of styles across the width of the hero, with a pause control, and the timetable printed like a club flyer below it.

## States
Ticker: running / paused (aria-pressed) / reduced-motion static. Rows: hover red rule sweep. Buttons: default/hover/press/focus. No form.

## Content rules
The 4.9 rating, the address, the closing time, women-owned and LGBTQ+ friendly are from the Google listing. The timetable is explicitly labelled indicative, with the studio's number beside it. No stock photography, no invented testimonials.

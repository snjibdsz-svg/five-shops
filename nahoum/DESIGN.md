# Nahoum & Sons — design contract

Surface: single-page site for a working shop. Mode: Persuade, with a Visit section that must operate.
Job of the page: get a person standing at New Market to walk to F20 Bertram Street, and get everyone else to want the cheese straws.

## Direction
A letterpress trade catalogue, not a "vintage bakery" pastiche. The reference is a Calcutta merchant's price list: didone capitals, hairline rules, dotted leaders, one oxblood stamp. Nothing rounded, nothing cream-and-terracotta, no script font, no "artisan" badges.

Named anti-reference: the AI bakery page — cream #F4F1EA, italic serif headline, three rounded cards with icons, "Baked with love since forever".

## Tokens
- paper #EDE6D8, paper-deep #E3D9C6, ink #17120E, ink-soft #4C4136, rule #C6B99F, oxblood #6B1D26, brass #8C6D33
- type: Bodoni Moda (display, 400/500 + italic), Archivo (text, 400/500/600). Two families.
- scale: 12 / 14 / 16 / 19 / 24 / 34 / 52 / clamp(64,11vw,150)
- space: 4 8 12 20 32 52 84 136
- radius: 0 everywhere. One 2px inset on the printed slip only.
- motion: one hero entrance (words rise 18px, stagger 90ms, 520ms, ease-out strong). Press scale .97. No section reveals.

## Layout
Single measure, 1200px cap, 12-col grid, asymmetric: text in cols 1–7, the counter slip in 8–12. Full-bleed rules break the grid deliberately.

## Signature
The counter board: a printed slip of what is on the tray today, dotted leaders running to the right edge, prices replaced by "by the piece / by the box" because this shop prices at the counter.

## States
Nav: closed / open. Links: hover underline 1px→3px, focus-visible 2px oxblood offset 3px. Buttons: default/hover/press/focus/disabled. Form: none (no form; the phone is not listed). Empty state: n/a.

## Content rules
No invented prices, no invented testimonials, no invented phone. The closes-at time comes from the Google listing and is labelled as such. Product names are the shop's known lines.

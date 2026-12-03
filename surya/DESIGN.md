# Surya Book House — design contract

Surface: one-page site for a general bookshop in Kochi. Mode: Persuade, with a working "ask for a book" action.
Job: make someone on Market Road walk in, and let anyone else send a title they want held.

## Direction
A Malayalam literary journal, printed two colours. Not a "cosy bookshop" pastel world: no stacked-books illustration, no reading-nook photography, no sage green. The material is the script itself — Malayalam display type set large, Latin text kept quiet underneath it.

Named anti-reference: cream + terracotta + italic serif "independent bookshop" template with three round cards.

## Tokens
- paper #f4ecdd, paper-deep #eadfc9, ink #1b2036, ink-soft #4a4a58, saffron #cf5a1d, leaf #33553f, rule #d3c4a6
- type: Anek Malayalam (display 600/700, Malayalam + Latin), Newsreader (text 400/500, italic for the one pull line)
- scale: 13 / 15 / 17 / 20 / 26 / 36 / 52 / clamp(72, 16vw, 190)
- space: 4 8 12 20 32 52 84 120
- radius: 0. The only curve on the page is the sun disc.
- motion: spines lift 8px on hover/focus (transform only, 180ms). One hero reveal. Nothing else moves.

## Layout
Shelf runs full-bleed under the hero, breaking the measure on purpose; the rest sits in a 1180px cap. Hero is 7/5: the word and disc left, the shop's one sentence right.

## Signature
The shelf: seven real Malayalam titles as typed spines, set vertically, uneven heights, lit from the left by a soft warm gradient. No images.

## States
Spine: rest / hover / focus-visible. Form: default, invalid (inline message + aria-describedby), submitting, sent (WhatsApp handoff explained). Links: hover underline thickens.

## Content rules
Real titles, real authors. The shelf is labelled "what tends to be on the shelf" so it is never a stock claim. The WhatsApp handoff is real. No invented awards, no invented years in business.

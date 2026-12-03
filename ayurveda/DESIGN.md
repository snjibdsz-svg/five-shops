# Shri Shiv Shakti Ayurveda — design contract

Surface: one page for a working clinic in Munshi Pulia. Mode: Persuade + Operate (the check must work).
Job: get a person with a real complaint to book a consultation, without promising them a cure.

## Direction
A dispensary chart, not a spa. Pale green-grey wall, ink green, one turmeric accent, Devanagari set as a real element rather than decoration. Structure comes from clinical tables and a numbered index, not from three rounded cards with leaf icons.

Named anti-reference: sage green + beige "wellness" page, lotus logo, "ancient wisdom for modern living", stock photo of stones and a candle.

## Tokens
- ground #e9eae2, paper #f4f3ec, ink #14251c, ink-soft #4a5750, leaf #2f5b41, turmeric #a9661a, rule #c6c9ba
- type: Spectral (display 300/400, body 400/600), Karla (UI, labels, numbers), Tiro Devanagari Sanskrit (Devanagari only)
- scale: 12 / 13 / 16 / 18 / 22 / 30 / 44 / clamp(56, 8vw, 104)
- space: 4 8 12 18 28 44 72 104
- radius: 0 on structure, 999px only on the result bars' caps (they are data, and the cap reads as a measurement).
- motion: result bars grow 520ms on reveal; no ambient motion; one hero reveal.

## Layout
12-col. Left index rail with the section list at ≥64rem (a chart's tab strip), collapsing to a top nav below it. The check is a two-column block: question list left, sticky result card right.

## Signature
The prakriti check: six questions, three answers each, scored live, with the result drawn as three bars and a plain-language reading. It never claims to diagnose.

## States
Radio: rest/hover/checked/focus. Bars: zero and filled. Result: empty (before finishing), partial ("4 of 6 answered"), complete. Form: invalid, submitting, sent. Buttons: default/hover/press/focus.

## Content rules
No cure claims, no testimonials, no invented credentials. The disclaimer sits with the result, not in the footer alone. Fees and treatment durations are marked indicative and the real number is one tap away.

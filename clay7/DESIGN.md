# Clay7Studio — design contract

Surface: one page for a working pottery studio that takes students. Mode: Persuade, action = book a place.
Job: get a beginner to send a WhatsApp message about a class, and get the studio taken seriously by someone who already throws.

## Direction
A ceramicist's spec sheet, not a "handmade wellness" page. Grey studio wall, iron-oxide line drawings, dimension ticks, plain workshop language. The craft is shown as engineering: profiles, diameters, stages of throwing. No clay-smeared hands photography, no terracotta blobs, no "slow living" copy.

Named anti-reference: cream + terracotta + rounded cards with "Handmade with love" and a macramé photo.

## Tokens
- wall #d8d4c8, slip #efebe1, iron #2a241f, iron-soft #55504a, oxide #7a4126, celadon #7f9086, rule #b9b3a4
- type: Bricolage Grotesque (display, 500/600), Instrument Sans (text 400/500), ui-monospace for measurements only — three roles, the mono exists because the material is a technical drawing.
- scale: 12 / 13 / 16 / 18 / 22 / 30 / 44 / clamp(56, 8vw, 108)
- space: 4 8 12 18 28 44 72 104
- radius: 0 except 3px on the drawing plate.
- motion: stage crossfade 240ms; press .97; one hero reveal.

## Layout
12-col, asymmetric 6/5. The drawing plate sits on the right at 100% of its column and never drops below 320px wide. Class list is a table of rows, not cards.

## Signature
Fig. 01: a stoneware cup drawn as a profile with real dimension lines, and three stage tabs (centred, opened, pulled) that redraw the same vessel mid-throw.

## States
Stage tabs: rest / hover / aria-pressed / focus. Buttons: default/hover/active/focus. No form: booking is a WhatsApp handoff with the message pre-written.

## Content rules
No invented fees. Every price line reads "fees on enquiry" with the studio's real number beside it. Address and closing time from the Google listing. No stock photos.

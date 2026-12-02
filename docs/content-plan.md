# Astrology content plan

Every keyword pattern we plan pages for is in `docs/content-keywords.csv` (made by `node scripts/content-keywords.mjs`, with US Google monthly searches from DataForSEO added by `node scripts/keyword-volumes.mjs`, about $0.27 a run). Sorted by searches, highest first.

**2,930 keywords, about 1,481,810 US searches a month in all.** Volumes are Google Ads estimates for the US only; worldwide demand is larger.

## Groups

| Group | Keywords | US searches a month | Page template |
|---|---|---|---|
| planet in sign | 120 | 265,290 | placement |
| sign people | 24 | 209,100 | sign section |
| retrograde | 18 | 142,400 | cycle |
| angles | 48 | 107,430 | placement |
| house meaning | 12 | 97,400 | house |
| natal aspect | 455 | 87,690 | aspect |
| planet in house | 120 | 82,440 | placement |
| synastry aspect | 275 | 80,230 | synastry |
| sun moon combo | 144 | 73,270 | combo |
| sign on cusp | 144 | 64,200 | house |
| point in sign | 120 | 63,530 | placement |
| returns | 7 | 33,580 | cycle |
| planet meaning | 20 | 30,610 | planet |
| lunations | 48 | 30,300 | sky |
| synastry overlay | 156 | 24,880 | synastry |
| point in house | 120 | 19,190 | placement |
| sun rising combo | 144 | 17,690 | combo |
| stellium | 24 | 13,260 | placement |
| retrograde in sign | 36 | 9,490 | cycle |
| technique | 20 | 8,640 | article |
| transit house | 72 | 8,560 | transit |
| transit aspect | 335 | 4,400 | transit |
| decans | 36 | 3,130 | sign section |
| house rulers | 144 | 2,560 | house |
| composite | 240 | 2,100 | synastry |
| solar return | 48 | 440 | cycle |

## Top 40 keywords

| Keyword | Searches | Page |
|---|---|---|
| mercury retrograde | 110,000 | `/astrology/mercury-retrograde` |
| gemini man | 40,500 | `/zodiac/gemini#man` |
| saturn return | 27,100 | `/astrology/saturn-return` |
| venus retrograde | 18,100 | `/astrology/venus-retrograde` |
| scorpio rising | 14,800 | `/astrology/scorpio-rising` |
| pisces rising | 12,100 | `/astrology/pisces-rising` |
| 3rd house astrology | 12,100 | `/astrology/3rd-house` |
| 9th house astrology | 12,100 | `/astrology/9th-house` |
| virgo man | 12,100 | `/zodiac/virgo#man` |
| scorpio man | 12,100 | `/zodiac/scorpio#man` |
| moon in scorpio | 9,900 | `/astrology/moon-in-scorpio` |
| leo rising | 9,900 | `/astrology/leo-rising` |
| 6th house astrology | 9,900 | `/astrology/6th-house` |
| 11th house astrology | 9,900 | `/astrology/11th-house` |
| libra man | 9,900 | `/zodiac/libra#man` |
| aquarius man | 9,900 | `/zodiac/aquarius#man` |
| pisces man | 9,900 | `/zodiac/pisces#man` |
| moon in aries | 8,100 | `/astrology/moon-in-aries` |
| moon in gemini | 8,100 | `/astrology/moon-in-gemini` |
| moon in sagittarius | 8,100 | `/astrology/moon-in-sagittarius` |
| moon in aquarius | 8,100 | `/astrology/moon-in-aquarius` |
| moon in pisces | 8,100 | `/astrology/moon-in-pisces` |
| virgo rising | 8,100 | `/astrology/virgo-rising` |
| libra rising | 8,100 | `/astrology/libra-rising` |
| sagittarius rising | 8,100 | `/astrology/sagittarius-rising` |
| 2nd house astrology | 8,100 | `/astrology/2nd-house` |
| 8th house astrology | 8,100 | `/astrology/8th-house` |
| aries man | 8,100 | `/zodiac/aries#man` |
| taurus man | 8,100 | `/zodiac/taurus#man` |
| cancer man | 8,100 | `/zodiac/cancer#man` |
| scorpio woman | 8,100 | `/zodiac/scorpio#woman` |
| capricorn man | 8,100 | `/zodiac/capricorn#man` |
| moon in taurus | 6,600 | `/astrology/moon-in-taurus` |
| moon in virgo | 6,600 | `/astrology/moon-in-virgo` |
| moon in capricorn | 6,600 | `/astrology/moon-in-capricorn` |
| venus in scorpio | 6,600 | `/astrology/venus-in-scorpio` |
| gemini rising | 6,600 | `/astrology/gemini-rising` |
| cancer rising | 6,600 | `/astrology/cancer-rising` |
| capricorn rising | 6,600 | `/astrology/capricorn-rising` |
| 5th house astrology | 6,600 | `/astrology/5th-house` |

## Page templates

- **placement** (built): laid out like a tarot card meaning page, for every point in every sign and house: `/astrology/<planet>-in-<sign>`, `/astrology/<sign>-rising`, `/astrology/<sign>-midheaven`, `/astrology/part-of-fortune-in-<sign>`, `/astrology/lilith-in-<sign>` and `/astrology/<point>-in-<nth>-house`. Hero with the point and sign (or house), a facts row (element, mode, sign ruler, dignity; for houses the life area, house type and natural sign), keywords at its best and under strain (astrology's upright and reversed), description, the placement at its best (love, career, money, feelings, actions), a shop block, the placement under strain (same five), working with it, a cheat sheet, famous people from the Pantheon list, questions, quick links to the same point in every sign or house and every point in the same sign or house, then products. Copy goes in `src/lib/placements/copy/<slug>.ts` (type `PlacementCopy`, written to `docs/placement-writing.md`), then `node scripts/placement-pages.mjs`.
- **planet, house, sign section, cycle, sky, synastry, combo, aspect, transit, article**: later templates, in that order of search demand.

## Writing order

1. Planet in sign (120 pages, 265k searches): Moon first (the highest volumes), then Venus, Mars, Mercury, Sun, Jupiter, Saturn, outer planets.
2. Rising signs and other angles (48 pages, 107k).
3. Houses (12 pages, 97k) and planet in house (120 pages, 82k).
4. Retrogrades and returns (25 pages, 176k): Mercury retrograde alone is 110k.
5. Sun and Moon combinations, points in signs, synastry overlays and aspects.

Already covered on sign pages: the sign man and woman sections (209k) and decans; give each its own anchor and title so they rank.

## Cost

Pages are static, so hosting cost per page is close to nothing. Writing is a one-time Claude cost: Claude Opus 5.5 at $4 per million input tokens and $20 per million output tokens (Anthropic's price list, 3 November 2026), half that through the Batch API. One placement page is about 2,000 words: roughly 6,000 input tokens (rules and a finished example) and 7,000 output tokens with thinking, so about $0.16 a page, or $0.08 by batch.

| Batch | Pages | Standard | Batch API |
|---|---|---|---|
| Planet in sign | 120 | ~$19 | ~$10 |
| Planet and point placements, angles, houses (signs and houses) | 540 | ~$86 | ~$43 |
| Every keyword in the list | 2,930 | ~$470 | ~$235 |

The December 2026 run wrote 300 placement pages (every point in every sign and house) with 25 Claude Opus 5.5 writer agents of 12 pages each. Agents reread their files and run the tests as they go, so input is mostly cached context: about $2 to $4 per agent, roughly $60 to $90 for the run (check: the exact bill is in the Anthropic console).

Aspect pages (December 2026): 1,022 pages (637 natal, 385 synastry, 19 of them short never pages). At the rate of the placement run, about $200 to $310 one time (check). They are static, so the monthly bill stays the same.

Deeper rewrite (December 2026): every placement, aspect, sign, sign pair, tool guide and Learn article rewritten to the new standard (over 3,500 words for placement and aspect pages, developed and undeveloped in place of strain), 1,449 pages in 222 writer agents. Each agent reads its pages and writes about twice as many words as the first run, so about $2 to $3.50 per agent, roughly $450 to $780 one time (check: the exact bill is in the Anthropic console). The pages stay static, so the monthly bill stays the same.

Monthly running cost does not change: $0 at Beta and at Growth, beyond the hosting already in `docs/plan.md`. Every page still needs a human read before it goes live, and `src/lib/placements/placements.test.ts` checks the copy rules and length.

## Written reports (December 2026)

Every paid report is written for the buyer by Claude Opus 5.5 (writer pass, editor pass, up to two fix passes) through the Message Batches API at half price, from the computed chart data. Per report, at $2 in and $10 out per million tokens in a batch (check): a typical 6,000 to 9,000 word report reads about 15,000 tokens and writes about 23,000 (with thinking) in each of the two passes, about $0.55; the longest (Grand Horoscope, 15,000 words) about $0.90; a fix pass adds $0.20 to $0.40; a report written directly near its deadline costs twice as much. Call it $0.50 to $1.50 per report (check).

The bill grows with orders, never with visits. Assuming 0.2% of visits buy a report (check):
- Beta, 50k visits a month: about 100 reports, $50 to $150 a month in Claude tokens, against about $3,000 in sales at a $30 average.
- Growth, 2M visits a month: about 4,000 reports, $2,000 to $6,000 a month, against about $120,000 in sales.
Stripe's fee (2.9% + $0.30 per sale, check) comes on top. Servers stay the same: the worker runs inside the Node app.

The 14 samples at `/reports/sample` were written once by the same prompts, about $40 to $80 one time (check).

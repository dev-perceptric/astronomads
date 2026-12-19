# Writing aspect pages

How to write one aspect page (`/astrology/<slug>`). Every page is original Astronomads copy written from what you
know of astrology. Never copy, paraphrase or look up another site's article or a book. Do not browse.

## The file

One TypeScript file per page in `src/lib/aspects/copy/`, named by the page address, exporting one const named after
the file in capitals with underscores, typed `AspectCopy` (`src/lib/aspects/types.ts`). Points come in this order,
and the earlier one is always `a`: Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto, Chiron,
North Node, Ascendant, Midheaven.

| Page | File | Const | Fields |
|---|---|---|---|
| Venus Trine Mars (natal) | `venus-trine-mars.ts` | `VENUS_TRINE_MARS` | `kind: 'natal', a: 'venus', aspect: 'trine', b: 'mars'` |
| Venus Trine Mars in Synastry | `synastry-venus-trine-mars.ts` | `SYNASTRY_VENUS_TRINE_MARS` | `kind: 'synastry', a: 'venus', aspect: 'trine', b: 'mars'` |
| Sun Square Mercury (never forms) | `sun-square-mercury.ts` | `SUN_SQUARE_MERCURY` | `kind: 'never', a: 'sun', aspect: 'square', b: 'mercury'` |
| Moon Opposite North Node | `moon-opposite-north-node.ts` | `MOON_OPPOSITE_NORTH_NODE` | `a: 'moon', b: 'nnode'` |
| Saturn Bi-Quintile Ascendant | `saturn-biquintile-ascendant.ts` | `SATURN_BIQUINTILE_ASCENDANT` | `a: 'saturn', b: 'asc', aspect: 'biquintile'` |

Point keys: `sun moon mercury venus mars jupiter saturn uranus neptune pluto chiron nnode asc mc`.
Aspect keys and words in the address: conjunction (conjunct), sextile, square, trine, opposition (opposite),
quintile, biquintile. Synastry pages use only the ten planets and the Ascendant.

## Shapes

```ts
import type { AspectCopy } from '../types';

export const VENUS_TRINE_MARS: AspectCopy = {
  kind: 'natal',
  a: 'venus', aspect: 'trine', b: 'mars',
  essence: '...',          // one line, under 25 words
  intro: '...',            // one paragraph, 70 to 110 words
  keywords: { best: [8 short lowercase phrases], strained: [8 short lowercase phrases] },  // best = developed, strained = undeveloped
  description: [4 or 5 paragraphs],   // what each point does, what the aspect does, how they meet, and that one person shows both sides
  quote: '...',
  best: {                  // the developed side. Natal: the same shape as placement pages
    overview: [3 or 4 paragraphs],
    lines: { love: '...', career: '...', money: '...' },
    love: [3 or 4 paragraphs], career: [3], money: [3], feelings: [3], actions: [3],
  },
  strained: { same shape },  // the undeveloped side (the field keeps its old name; the word never appears in the copy)
  growth: [4 or 5 paragraphs],  // concrete steps that move the undeveloped side toward the developed one
  faq: [8 to 10 { q, a }],
};
```

Synastry pages (`kind: 'synastry'`) use couple sections on each side:

```ts
  best: {
    overview: [3 or 4 paragraphs],
    lines: { attraction: '...', friendship: '...', conflict: '...' },
    attraction: [3 or 4 paragraphs],   // chemistry, romance, desire
    friendship: [3],              // talk, fun, being friends
    conflict: [3],                // how they fight and make up
    longRun: [3],                 // living together, commitment, years in
    forA: [3],                    // how it feels for the person whose planet comes first ("the Venus person")
    forB: [3],                    // how it feels for the person whose planet comes second ("the Mars person")
  },
```

Write synastry for any two people: couples of any gender, and friends or family where it fits. Call them
"the Venus person" and "the Mars person", or "your Venus, their Mars".

Never pages (`kind: 'never'`) are shorter (1,100 to 1,500 words): `essence`, `intro`, `why` (3 or 4 paragraphs on the
astronomy, in plain words, with the real numbers), `instead` (4 or 5 paragraphs: the aspect that does form between these two, the
synastry version, the transit, and what people often mean when they search this), and `faq` (6 to 8).

## By sign, element, modality and axis

Natal and synastry pages read the aspect through the signs it links. Each entry is one paragraph of 60 to 100
words (the test needs at least 40), in this exact order (`signGroups` and `houseGroups` in `src/lib/aspects/meta.ts`):

| Aspect | `bySign` | `byHouse` (natal only, pairs without Ascendant or Midheaven) |
|---|---|---|
| Conjunction | 12 signs, Aries to Pisces: "Venus conjunct Mars in Aries" | 12 houses, 1st to 12th |
| Trine | 4 elements: fire, earth, air, water | none |
| Sextile | 2 element pairs: fire and air, earth and water | none |
| Square | 3 modes: cardinal, fixed, mutable | none |
| Opposition | 6 axes: Aries and Libra, Taurus and Scorpio, Gemini and Sagittarius, Cancer and Capricorn, Leo and Aquarius, Virgo and Pisces | 6 house axes: 1st and 7th, 2nd and 8th, 3rd and 9th, 4th and 10th, 5th and 11th, 6th and 12th |
| Quintile, bi-quintile | none | none |

Every aspect with `bySign` also takes `outOfSign`: one paragraph on the aspect formed by degree across the usual
sign line (a trine between Leo at 29° and Capricorn at 1°, for one), and how it reads: real, a little less smooth,
mixing the two signs it actually touches.

Make each entry specific to the pair and the signs: what the element, mode, axis, sign or house adds to this
aspect between these two points, with one concrete example. Synastry entries speak of the two people ("your Venus
in fire, their Mars in fire"). For axes, say what each end of the axis pulls toward.

```ts
  bySign: ['In fire signs ...', 'In earth signs ...', 'In air signs ...', 'In water signs ...'],   // a trine
  outOfSign: '...',
```

## Length

Natal and synastry pages: over 3,500 words in all (the test counts every field). Aim for 3,800 to 4,500.
Paragraphs run 60 to 120 words. Every section on each side has at least 3 paragraphs (overview, love, career,
money, feelings, actions; or overview, attraction, friendship, conflict, long run and each person), every paragraph
in them at least 45 words, and at least 8 questions. The test checks all of it.

## Detail

More detail means more that a reader can picture and use, never padding. Draw on these:

- One everyday scene: a person at a specific moment (a Sunday phone call, a pay review, the second year of a
  lease, a group chat after a fight) and what this aspect makes them say or do there.
- What changes it: the signs, houses or a tight orb that make it louder, and what a wide orb feels like.
- How it moves through a life: how it tends to show at 20, at 35 and at 50, or early and late in a bond.
- One practical move the reader can try this week.

The scene is required in every section; use the other three where they fit, never all of them every time. No stock frames that repeat across sections or pages ("At 20," "By 35," "This week, try"). Vary the shape by hand.

The questions answer what people really search: how common it is (from the table below only), whether it is
good or bad, how it shows in love, at work and with money, whether it fades with age, and what it means if the
person sees both sides in themselves.

## Copy rules (the test fails a page that breaks the first four)

1. Never the word "not", and no contractions ending in n't. Say it the positive way.
2. No em dashes or en dashes. Use commas, colons or a new sentence. Avoid hyphens too (write "long term"),
   except the aspect name "bi-quintile".
3. Never the words "quietly" or "strain" (also "strained", "strains").
4. Name no real people.
5. No "X, not Y" shapes. No stacking of items in threes as a habit: vary list lengths or give one example.
6. Plain words at a 9th grade reading level, a mix of short and longer sentences, warm and direct, concrete everyday examples.
7. None of these: "delve", "tapestry", "journey", "navigate", "unlock", "embrace", "realm", "vibrant",
   "testament", "in today's world", "it's important to note". No closing summary that repeats the page.
8. Every page is different. Fresh images, examples and sentence shapes on each one.
9. The undeveloped side is honest and kind, with a way back.

## Developed and undeveloped

The two sides of every page are "developed" and "undeveloped". Use those words in the copy ("when this aspect is
developed", "the undeveloped Venus person", "in its undeveloped form"); never "strain", "at its best" or
"under strain". Say plainly, in the description and in one question, that the same aspect carries both sets of traits:
most people show some of each, often in the same week, and the mix shifts with age, stress, the people around
them and the effort they put in. Undeveloped is a starting point, never a verdict.

## The aspects

| Aspect | Angle | Orb on our charts | Nature |
|---|---|---|---|
| Conjunction | 0° | 8° | Fusion: the two act as one, for better and worse |
| Sextile | 60° | 4° | Opportunity: easy help that pays off when you use it |
| Square | 90° | 6° | Friction: pressure that drives growth and action |
| Trine | 120° | 6° | Flow: natural talent and ease, sometimes taken for granted |
| Opposition | 180° | 7° | Polarity: a pull between two ends, often seen in other people |
| Quintile | 72° | 2° | Talent: a fifth harmonic aspect of creative skill and style, built through practice |
| Bi-quintile | 144° | 2° | Talent: a subtler fifth harmonic gift, often showing later in life |

## The points

- Planets: as on the placement pages (`docs/placement-writing.md`).
- **Chiron**: the wounded healer, the old hurt and the skill of healing others that grows from it.
- **North Node**: the direction of growth. North Node opposite a planet means the South Node sits on it: an old
  strength to lean on less. Squares to the nodes are "skipped steps" that ask for balance.
- **Ascendant**: body, first impressions, how you meet the world. Needs an exact birth time: say so in an FAQ.
- **Midheaven**: career, reputation, public path. Needs an exact birth time: say so in an FAQ.

## How common each natal aspect is

From the Astronomads engine, share of births from 1900 to 2025 with the aspect within orb. You may quote these
rounded ("about 7 in 100 people"). The page shows the exact number in its facts row.

| Pair | Conjunct | Sextile | Square | Trine | Opposite | Quintile | Bi-quintile |
|---|---|---|---|---|---|---|---|
| Sun and Moon | 4.4% | 4.5% | 6.8% | 6.7% | 3.8% | 2.2% | 2.2% |
| Sun and Mercury | 23.5% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Sun and Venus | 12.3% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Sun and Mars | 7.4% | 6.2% | 6.7% | 4.0% | 1.3% | 2.8% | 0.9% |
| Sun and Jupiter | 5.3% | 4.9% | 6.7% | 6.0% | 3.1% | 2.4% | 1.9% |
| Sun and Saturn | 4.9% | 4.7% | 6.7% | 6.3% | 3.5% | 2.3% | 2.0% |
| Sun and Uranus | 4.6% | 4.5% | 6.7% | 6.5% | 3.7% | 2.3% | 2.1% |
| Sun and Neptune | 4.6% | 4.5% | 6.7% | 6.6% | 3.8% | 2.2% | 2.2% |
| Sun and Pluto | 4.6% | 4.5% | 6.7% | 6.6% | 3.7% | 2.2% | 2.2% |
| Sun and North Node | 4.7% | 4.3% | 6.3% | 6.5% | 4.1% | 2.1% | 2.3% |
| Moon and Mercury | 4.4% | 4.5% | 6.8% | 6.7% | 3.8% | 2.3% | 2.2% |
| Moon and Venus | 4.4% | 4.5% | 6.7% | 6.7% | 3.9% | 2.2% | 2.2% |
| Moon and Mars | 4.5% | 4.4% | 6.7% | 6.7% | 3.9% | 2.2% | 2.2% |
| Moon and Jupiter | 4.5% | 4.5% | 6.7% | 6.6% | 3.9% | 2.2% | 2.2% |
| Moon and Saturn | 4.5% | 4.5% | 6.7% | 6.7% | 3.9% | 2.2% | 2.2% |
| Moon and Uranus | 4.5% | 4.5% | 6.7% | 6.7% | 3.9% | 2.2% | 2.2% |
| Moon and Neptune | 4.4% | 4.4% | 6.7% | 6.7% | 3.9% | 2.2% | 2.2% |
| Moon and Pluto | 4.4% | 4.4% | 6.7% | 6.7% | 3.9% | 2.2% | 2.2% |
| Moon and North Node | 4.5% | 4.4% | 6.6% | 6.6% | 3.9% | 2.2% | 2.2% |
| Mercury and Venus | 13.3% | 7.8% | 0.0% | 0.0% | 0.0% | 0.9% | 0.0% |
| Mercury and Mars | 7.8% | 5.4% | 6.6% | 3.9% | 1.3% | 3.1% | 0.9% |
| Mercury and Jupiter | 5.2% | 4.8% | 6.7% | 6.0% | 3.1% | 2.3% | 1.9% |
| Mercury and Saturn | 4.9% | 4.7% | 6.7% | 6.3% | 3.4% | 2.4% | 2.1% |
| Mercury and Uranus | 4.6% | 4.6% | 6.7% | 6.6% | 3.7% | 2.2% | 2.1% |
| Mercury and Neptune | 4.8% | 4.4% | 6.8% | 6.6% | 3.6% | 2.3% | 2.2% |
| Mercury and Pluto | 4.6% | 4.7% | 6.6% | 6.5% | 3.6% | 2.1% | 2.2% |
| Mercury and North Node | 5.4% | 3.8% | 6.0% | 8.2% | 3.9% | 2.2% | 2.2% |
| Venus and Mars | 8.1% | 6.0% | 6.7% | 5.2% | 1.4% | 2.4% | 1.0% |
| Venus and Jupiter | 5.3% | 4.8% | 6.6% | 6.0% | 3.3% | 2.3% | 2.0% |
| Venus and Saturn | 4.9% | 4.5% | 6.7% | 6.3% | 3.6% | 2.3% | 2.0% |
| Venus and Uranus | 4.5% | 4.5% | 6.7% | 6.6% | 3.8% | 2.3% | 2.1% |
| Venus and Neptune | 4.6% | 4.5% | 6.7% | 6.6% | 3.7% | 2.2% | 2.1% |
| Venus and Pluto | 4.6% | 4.5% | 6.7% | 6.6% | 3.6% | 2.3% | 2.2% |
| Venus and North Node | 4.6% | 4.3% | 6.4% | 6.6% | 3.9% | 2.2% | 2.3% |
| Mars and Jupiter | 4.5% | 5.2% | 6.8% | 5.6% | 4.9% | 2.9% | 1.7% |
| Mars and Saturn | 4.8% | 4.4% | 6.0% | 6.4% | 4.2% | 2.0% | 2.1% |
| Mars and Uranus | 4.5% | 4.3% | 6.9% | 6.7% | 3.8% | 2.3% | 2.2% |
| Mars and Neptune | 4.2% | 4.3% | 6.8% | 6.5% | 3.9% | 2.3% | 2.2% |
| Mars and Pluto | 4.4% | 4.4% | 6.7% | 6.2% | 3.6% | 2.5% | 2.1% |
| Mars and North Node | 4.7% | 4.5% | 6.8% | 6.6% | 4.2% | 2.5% | 2.0% |
| Jupiter and Saturn | 5.1% | 4.7% | 6.6% | 6.3% | 3.6% | 2.8% | 2.0% |
| Jupiter and Uranus | 5.6% | 3.9% | 5.4% | 6.3% | 3.9% | 2.7% | 2.3% |
| Jupiter and Neptune | 4.8% | 4.7% | 6.6% | 6.4% | 3.8% | 2.1% | 2.2% |
| Jupiter and Pluto | 4.3% | 4.2% | 6.5% | 6.1% | 3.5% | 2.5% | 1.6% |
| Jupiter and North Node | 4.1% | 3.2% | 8.2% | 5.1% | 3.1% | 1.5% | 2.5% |
| Saturn and Uranus | 3.5% | 4.5% | 7.3% | 7.1% | 4.0% | 2.3% | 2.8% |
| Saturn and Neptune | 4.5% | 4.4% | 6.8% | 6.5% | 3.6% | 2.1% | 1.9% |
| Saturn and Pluto | 5.2% | 4.6% | 6.3% | 6.7% | 3.3% | 2.2% | 2.5% |
| Saturn and North Node | 3.4% | 3.8% | 7.3% | 8.4% | 4.9% | 2.0% | 2.6% |
| Uranus and Neptune | 6.5% | 3.6% | 3.9% | 4.9% | 5.7% | 1.3% | 1.8% |
| Uranus and Pluto | 4.9% | 6.4% | 8.4% | 4.4% | 3.0% | 3.1% | 1.0% |
| Uranus and North Node | 4.5% | 5.5% | 6.5% | 5.4% | 4.2% | 1.8% | 1.8% |
| Neptune and Pluto | 0.0% | 36.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Neptune and North Node | 4.7% | 4.4% | 6.9% | 6.5% | 3.6% | 2.3% | 2.0% |
| Pluto and North Node | 4.0% | 4.5% | 6.7% | 6.9% | 4.4% | 2.1% | 2.9% |

Pairs with the Ascendant, Midheaven or Chiron have no number: they need birth times, or Chiron is outside our engine.

## Slow pairs

Pairs of slow planets (Jupiter through Pluto, and Chiron) are shared by everyone born in a span of months or years.
Write about the generation, then keep love, career and money personal (the houses involved and aspects to
personal planets make it personal). Neptune and Pluto make only some aspects in any one lifetime:

- Neptune conjunction Pluto: 1400 to 1405; 1885 to 1898; 2378 to 2391
- Neptune square Pluto: 1563 to 1578; 1810 to 1825; 2055 to 2071; 2302 to 2318; 2548 to 2563
- Neptune trine Pluto: 1589 to 1603; 1695 to 1794; 2082 to 2096; 2187 to 2286; 2575 to 2589
- Neptune opposition Pluto: 1638 to 1653; 2131 to 2147
- Neptune quintile Pluto: 1548 to 1557; 1832 to 1837; 2040 to 2049; 2325 to 2330; 2532 to 2541
- Neptune biquintile Pluto: 1612 to 1620; 1673 to 1682; 2105 to 2113; 2166 to 2174; 2598 to 2599

These Neptune and Pluto pages are full natal pages written about those generations, past and future.

When a page names the years a slow planet spent in a sign (Pluto in Scorpio, Neptune in Capricorn), use only the
"Generational periods" table in `docs/placement-writing.md`, which comes from the Astronomads engine. Never give years
from memory.

## Never pages

These can never form in one birth chart, because Mercury stays within 28° of the Sun, Venus within 47° of the
Sun, and Mercury and Venus within about 74° of each other; the Ascendant and Midheaven can't be conjunct, opposite or
bi-quintile anywhere between 60°S and 60°N:

- `sun-sextile-mercury`
- `sun-square-mercury`
- `sun-trine-mercury`
- `sun-opposite-mercury`
- `sun-quintile-mercury`
- `sun-biquintile-mercury`
- `sun-sextile-venus`
- `sun-square-venus`
- `sun-trine-venus`
- `sun-opposite-venus`
- `sun-quintile-venus`
- `sun-biquintile-venus`
- `mercury-square-venus`
- `mercury-trine-venus`
- `mercury-opposite-venus`
- `mercury-biquintile-venus`
- `ascendant-conjunct-midheaven`
- `ascendant-opposite-midheaven`
- `ascendant-biquintile-midheaven`

## Check your work

```
ASPECTS=venus-trine-mars,synastry-venus-trine-mars npx vitest run src/lib/aspects/aspects.test.ts
```

`ASPECTS` takes a comma separated list of file name starts. Fix every failure. Do not run `scripts/aspect-pages.mjs`,
do not edit `index.ts`, and do not commit.

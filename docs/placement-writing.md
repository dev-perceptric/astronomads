# Writing placement pages

How to write one placement page (`/astrology/<slug>`). Every page is original Astronomads copy, written from
what you know of astrology. Never copy, paraphrase or look up another site's article or a book. Do not browse.

## The file

One TypeScript file per page in `src/lib/placements/copy/`, named by the page address, exporting one const named
after the file in capitals with underscores, typed `PlacementCopy` (`src/lib/placements/types.ts`). A model to
copy the shape and tone from: `src/lib/placements/copy/moon-in-scorpio.ts`.

| Page | File | Const | Fields |
|---|---|---|---|
| Sun in Aries | `sun-in-aries.ts` | `SUN_IN_ARIES` | `point: 'sun', sign: 'aries'` |
| Aries Rising | `aries-rising.ts` | `ARIES_RISING` | `point: 'asc', sign: 'aries'` |
| Aries Midheaven | `aries-midheaven.ts` | `ARIES_MIDHEAVEN` | `point: 'mc', sign: 'aries'` |
| Part of Fortune in Aries | `part-of-fortune-in-aries.ts` | `PART_OF_FORTUNE_IN_ARIES` | `point: 'fortune', sign: 'aries'` |
| Lilith in Aries | `lilith-in-aries.ts` | `LILITH_IN_ARIES` | `point: 'lilith', sign: 'aries'` |
| Sun in the 1st House | `sun-in-1st-house.ts` | `SUN_IN_1ST_HOUSE` | `point: 'sun', house: 1` |
| Part of Fortune in the 7th House | `part-of-fortune-in-7th-house.ts` | `PART_OF_FORTUNE_IN_7TH_HOUSE` | `point: 'fortune', house: 7` |
| Lilith in the 12th House | `lilith-in-12th-house.ts` | `LILITH_IN_12TH_HOUSE` | `point: 'lilith', house: 12` |

House files use 1st, 2nd, 3rd, 4th ... 12th. A page has a `sign` or a `house`, never both.

```ts
import type { PlacementCopy } from '../types';

export const SUN_IN_ARIES: PlacementCopy = {
  point: 'sun',
  sign: 'aries',
  essence: '...',          // one line, under 25 words, for the hero and search results
  intro: '...',            // one paragraph, 70 to 110 words
  keywords: { best: [8 short lowercase phrases], strained: [8 short lowercase phrases] },  // best = developed, strained = undeveloped
  description: [4 or 5 paragraphs],   // what the point does, what the sign or house is, how they meet, and that one person shows both sides
  quote: '...',            // one line, a pull quote
  best: {
    overview: [3 or 4 paragraphs],
    lines: { love: '...', career: '...', money: '...' },   // one short line each, like a tarot card's
    love: [3 or 4 paragraphs], career: [3 paragraphs], money: [3 paragraphs],
    feelings: [3 paragraphs], actions: [3 paragraphs],
  },
  strained: { same shape as best },  // the undeveloped side (the field keeps its old name; the word never appears in the copy)
  growth: [4 or 5 paragraphs of practical steps from the undeveloped side toward the developed one],
  faq: [8 to 10 { q, a }],
};
```

## Length

Over 3,500 words in all (the test counts every field). Aim for 3,800 to 4,500. Paragraphs run 60 to 120 words.
Every section on each side (overview, love, career, money, feelings, actions) has at least 3 paragraphs, every
paragraph in them at least 45 words, and the page has at least 8 questions. The test checks all of it.

## Detail

More detail means more that a reader can picture and use, never padding. Draw on these:

- One everyday scene: a person at a specific moment (a first date, a pay review, a group chat, a Sunday with
  family) and what this placement makes them say or do there.
- What changes it: the dignity, an aspect from Saturn or Jupiter, the house it falls in (for signs) or the sign
  on the cusp (for houses), and how that shifts the picture.
- How it moves through a life: how it tends to show at 20, at 35 and at 50.
- One practical move the reader can try this week.

The scene is required in every section; use the other three where they fit, never all of them every time. No stock frames that repeat across sections or pages ("At 20," "By 35," "This week, try"). Vary the shape by hand.

## Copy rules (the test fails a page that breaks the first four)

1. Never the word "not", and no contractions ending in n't (don't, can't, won't, isn't, doesn't, aren't, wasn't).
   Say it the positive way: "stays", "skips", "avoids", "has trouble", "rarely", "without", "instead of", "never".
2. No em dashes or en dashes. Use commas, colons or a new sentence. Avoid hyphens too: write "long term", "all or nothing".
3. Never the words "quietly" or "strain" (also "strained", "strains").
4. Name no real people. Famous people are listed by the page from birth data.
5. No "X, not Y" or "not X but Y" shapes (rule 1 already blocks most). No stacking of items in threes as a habit:
   vary lists (two, four, five items) or give one concrete example instead.
6. Plain words at a 9th grade reading level, a mix of short and longer sentences, warm and direct. Use "you" and
   "people with this placement". Concrete everyday examples beat abstractions: a text left on read,
   a budget spreadsheet, a friend's couch at 2 a.m.
7. Avoid filler and AI tells: "delve", "tapestry", "journey", "navigate", "unlock", "embrace", "realm", "vibrant",
   "testament", "in today's world", "it's important to note". No closing summaries that repeat the page.
8. Every page is different. Do not reuse paragraphs or sentence frames from other pages; each sign and house
   gets its own images and examples.
9. The undeveloped side is the reversed card: honest about the hard side, never cruel, and always with a way back.

## Developed and undeveloped

The two sides of every page are "developed" and "undeveloped". Use those words in the copy ("when this placement
is developed", "in its undeveloped form"); never "strain", "at its best" or "under strain". Say plainly, in the
description and in one question, that the same placement carries both sets of traits: most people show some of
each, often in the same week, and the mix shifts with age, stress, the people around them and the effort they
put in. Undeveloped is a starting point, never a verdict.
10. Plain ASCII apostrophes and quotes are fine inside the strings (escape ' as \' in single quoted strings, or
    use double quotes for strings that contain apostrophes).

## FAQ

Real search questions people type, answered in 40 to 90 words each. Examples: "Is Venus in Scorpio good?",
"What does Leo rising look like?", "What jobs suit a Capricorn Midheaven?", "Is Saturn in the 7th house bad for
marriage?", "How do I find my Part of Fortune?", "What does Lilith in Scorpio mean in love?". For planets in
signs include one question on how this planet works with the person's Sun sign or rising sign.

## What each point is about

- **Sun**: identity, purpose, vitality, the father or role models, what you shine at. Sun sign pages are the most
  searched: cover personality in depth.
- **Moon**: feelings, needs, comfort, home, the mother or caregivers (already written).
- **Mercury**: how you think, talk, learn, write, decide, text, argue and study.
- **Venus**: how you love and want to be loved, attraction, taste, beauty, pleasure, friendship, money and values.
- **Mars**: drive, desire, anger, courage, competition, sex drive, how you go after what you want and how you fight.
- **Jupiter**: growth, luck, faith, generosity, where you find meaning and too much of a good thing. Stays a year in
  a sign, so it is shared by everyone born that year.
- **Saturn**: duty, limits, fear, time, hard work, mastery, authority, the lessons that pay off with age.
  Stays about two and a half years in a sign: write about a generation's shared lesson and the personal side.
- **Uranus, Neptune, Pluto**: generational. Talk about the generation (with the periods below, by decade or
  years) and how it shows in one person's life, mostly through the house it sits in and its aspects to
  personal planets. Keep the love, career and money sections personal and concrete.
- **Ascendant (rising sign)**: first impressions, the body, style, how you walk into a room, your approach to new
  things, the chart ruler (the ruler of the rising sign), and the Descendant (opposite sign) as what you seek
  in partners. Rising pages are heavily searched: cover appearance and style, first impressions, and how
  rising sign and Sun sign work together.
- **Midheaven (MC)**: career, calling, reputation, public image, the path you climb, what you want to be known
  for, the parent who shaped your ambitions, and the IC (opposite sign) as roots. Love sections: how career
  and love fit together, what partner supports your path.
- **Part of Fortune**: a calculated point (day births: Ascendant + Moon − Sun; night births: Ascendant + Sun − Moon)
  showing where wellbeing, ease, luck and material comfort flow when you follow the body and the natural path.
  Undeveloped: chasing luck in the wrong places, ignoring what makes you feel well, hoarding.
- **Lilith (Black Moon Lilith)**: the mean lunar apogee, the far point of the Moon's orbit. The wild, untamed,
  rejected or exiled self; anger at being controlled; raw desire; shame and taboo; what you refuse to give up.
  Developed: owned power, honesty about desire, fierce independence. Undeveloped: shame, rage, being pushed
  out, or pushing others out. Keep it grounded and respectful, no shock value.

## Dignities (planets in signs only)

| Planet | Rules | Exalted | Detriment | Fall |
|---|---|---|---|---|
| Sun | Leo | Aries | Aquarius | Libra |
| Moon | Cancer | Taurus | Capricorn | Scorpio |
| Mercury | Gemini, Virgo | Virgo | Sagittarius, Pisces | Pisces |
| Venus | Taurus, Libra | Pisces | Scorpio, Aries | Virgo |
| Mars | Aries, Scorpio | Capricorn | Libra, Taurus | Cancer |
| Jupiter | Sagittarius, Pisces | Cancer | Gemini, Virgo | Capricorn |
| Saturn | Capricorn, Aquarius | Libra | Cancer, Leo | Aries |
| Uranus | Aquarius (modern) | | Leo | |
| Neptune | Pisces (modern) | | Virgo | |
| Pluto | Scorpio (modern) | | Taurus | |

Mention the dignity once in the description where it applies, in plain words, and say what it means in practice.

## Houses

| House | Life areas | Type | Natural sign |
|---|---|---|---|
| 1st | self, body, first impressions, how you start things | angular | Aries |
| 2nd | money, values, possessions, self worth, talents | succedent | Taurus |
| 3rd | talk, learning, siblings, neighbors, short trips, daily mind | cadent | Gemini |
| 4th | home, family, roots, a parent, private life, the end of life | angular | Cancer |
| 5th | joy, romance, dating, children, creativity, play, risk | succedent | Leo |
| 6th | daily work, health, habits, service, pets, coworkers | cadent | Virgo |
| 7th | partners, marriage, contracts, open rivals, one to one bonds | angular | Libra |
| 8th | shared money, debt, intimacy, sex, death, inheritance, deep change | succedent | Scorpio |
| 9th | travel, higher study, faith, philosophy, law, publishing | cadent | Sagittarius |
| 10th | career, status, reputation, public life, a parent | angular | Capricorn |
| 11th | friends, groups, networks, hopes, causes, income from work | succedent | Aquarius |
| 12th | solitude, the hidden, rest, retreat, the unconscious, endings, hospitals, spiritual life | cadent | Pisces |

Planetary joys: Mercury in the 1st, Moon in the 3rd, Venus in the 5th, Mars in the 6th, Sun in the 9th,
Jupiter in the 11th, Saturn in the 12th. Mention it on those pages. For house pages, the love, career and
money sections ask: how does this planet in this life area shape love, work and money? Keep it tied to the
house's topics. A planet near the cusp of the next house also colors that house: one FAQ can say so.
House pages need an exact birth time: one FAQ can explain how to find your houses.

## Generational periods (from the Astronomads engine, first entry to final exit, retrograde back and forth included)

### Saturn

- Saturn in Aries: Mar 1908 to Jan 1911; Apr 1937 to Mar 1940; Mar 1967 to May 1969; Apr 1996 to Mar 1999; May 2025 to Apr 2028; Mar 2055 to Feb 2058; May 2084 to Mar 2087
- Saturn in Taurus: May 1910 to Mar 1913; Jul 1939 to May 1942; May 1969 to Feb 1972; Jun 1998 to Apr 2001; Apr 2028 to Jun 2030; May 2057 to Apr 2060; Jul 2086 to May 2089
- Saturn in Gemini: Jul 1912 to May 1915; May 1942 to Jun 1944; Jun 1971 to Apr 1974; Aug 2000 to Jun 2003; Jun 2030 to Jul 2032; Jul 2059 to May 2062; May 2089 to Jun 2091
- Saturn in Cancer: Aug 1914 to Jun 1917; Jun 1944 to Aug 1946; Aug 1973 to Jun 1976; Jun 2003 to Jul 2005; Jul 2032 to May 2035; Sept 2061 to Jun 2064; Jun 2091 to Aug 2093
- Saturn in Leo: Oct 1916 to Aug 1919; Aug 1946 to May 1949; Sept 1975 to Jul 1978; Jul 2005 to Sept 2007; Aug 2034 to Jul 2037; Jun 2064 to Aug 2066; Aug 2093 to Jun 2096
- Saturn in Virgo: Aug 1919 to Oct 1921; Sept 1948 to Aug 1951; Nov 1977 to Sept 1980; Sept 2007 to Jul 2010; Oct 2036 to Sept 2039; Aug 2066 to Oct 2068; Sept 2095 to Aug 2098
- Saturn in Libra: Oct 1921 to Sept 1924; Nov 1950 to Oct 1953; Sept 1980 to Aug 1983; Oct 2009 to Oct 2012; Sept 2039 to Jul 2042; Oct 2068 to Sept 2071; Dec 2097 to Oct 2100
- Saturn in Scorpio: Dec 1923 to Dec 1926; Oct 1953 to Oct 1956; Dec 1982 to Nov 1985; Oct 2012 to Sept 2015; Nov 2041 to Nov 2044; Dec 2070 to Dec 2073; Oct 2100 to 2103
- Saturn in Sagittarius: Feb 1897 to Oct 1900; Dec 1926 to Dec 1929; Jan 1956 to Jan 1959; Nov 1985 to Nov 1988; Dec 2014 to Dec 2017; Feb 2044 to Oct 2047; Dec 2073 to Dec 2076
- Saturn in Capricorn: Jan 1900 to Jan 1903; Mar 1929 to Nov 1932; Jan 1959 to Jan 1962; Feb 1988 to Feb 1991; Dec 2017 to Dec 2020; Jan 2047 to Jan 2050; Dec 2076 to Nov 2079
- Saturn in Aquarius: Jan 1903 to Jan 1906; Feb 1932 to Feb 1935; Jan 1962 to Dec 1964; Feb 1991 to Jan 1994; Mar 2020 to Mar 2023; Jan 2050 to Jan 2053; Mar 2079 to Feb 2082
- Saturn in Pisces: Apr 1905 to Mar 1908; Feb 1935 to Jan 1938; Mar 1964 to Mar 1967; May 1993 to Apr 1996; Mar 2023 to Feb 2026; Apr 2052 to Mar 2055; Feb 2082 to Jan 2085

### Uranus

- Uranus in Aries: Apr 1927 to Mar 1935; May 2010 to Mar 2019; Apr 2094 to 2103
- Uranus in Taurus: Jun 1934 to May 1942; May 2018 to Apr 2026
- Uranus in Gemini: Aug 1941 to Jun 1949; Jul 2025 to May 2033
- Uranus in Cancer: Aug 1948 to Jun 1956; Aug 2032 to May 2040
- Uranus in Leo: Aug 1955 to Aug 1962; Aug 2039 to Jul 2046
- Uranus in Virgo: Nov 1961 to Jun 1969; Oct 2045 to Sept 2052
- Uranus in Libra: Sept 1968 to Sept 1975; Dec 2051 to Aug 2059
- Uranus in Scorpio: Nov 1974 to Nov 1981; Nov 2058 to Oct 2065
- Uranus in Sagittarius: Dec 1897 to Dec 1904; Feb 1981 to Dec 1988; Jan 2065 to Nov 2072
- Uranus in Capricorn: Dec 1904 to Nov 1912; Feb 1988 to Jan 1996; Jan 2072 to Dec 2079
- Uranus in Aquarius: Jan 1912 to Jan 1920; Apr 1995 to Dec 2003; Mar 2079 to Feb 2087
- Uranus in Pisces: Apr 1919 to Jan 1928; Mar 2003 to Mar 2011; Feb 2087 to Feb 2095

### Neptune

- Neptune in Aries: Apr 2025 to Mar 2039
- Neptune in Taurus: May 2038 to May 2052
- Neptune in Gemini: before 1890 to May 1902; Jul 2051 to May 2066
- Neptune in Cancer: Jul 1901 to May 1916; Jul 2065 to Jul 2079
- Neptune in Leo: Sept 1914 to Jul 1929; Sept 2078 to Jul 2093
- Neptune in Virgo: Sept 1928 to Aug 1943; Sept 2092 to Jul 2107
- Neptune in Libra: Oct 1942 to Aug 1957
- Neptune in Scorpio: Dec 1955 to Nov 1970
- Neptune in Sagittarius: Jan 1970 to Nov 1984
- Neptune in Capricorn: Jan 1984 to Nov 1998
- Neptune in Aquarius: Jan 1998 to Feb 2012
- Neptune in Pisces: Apr 2011 to Jan 2026

### Pluto

- Pluto in Aries: Jun 2066 to Mar 2097
- Pluto in Taurus: Jun 2095 to after 2100
- Pluto in Gemini: before 1890 to May 1914
- Pluto in Cancer: Sept 1912 to Jun 1939
- Pluto in Leo: Oct 1937 to Jun 1958
- Pluto in Virgo: Oct 1956 to Aug 1972
- Pluto in Libra: Oct 1971 to Aug 1984
- Pluto in Scorpio: Nov 1983 to Nov 1995
- Pluto in Sagittarius: Jan 1995 to Nov 2008
- Pluto in Capricorn: Jan 2008 to Nov 2024
- Pluto in Aquarius: Mar 2023 to Jan 2044
- Pluto in Pisces: Mar 2043 to Feb 2068

Jupiter spends about a year in each sign. When you give years, give them as "from 1983 to 1995" (no dashes)
and use only the periods above.

## Check your work

Run the test on your own files only (other writers are adding files at the same time):

```
PLACEMENTS=sun-in- npx vitest run src/lib/placements/placements.test.ts
```

`PLACEMENTS` takes a comma separated list of file name starts, such as `aries-rising,taurus-rising` or `venus-in-`.
Fix every failure. Do not run `scripts/placement-pages.mjs`, do not edit `index.ts`, and do not commit.

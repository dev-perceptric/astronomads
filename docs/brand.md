# Astronomads brand guideline

**Night and marble.** Astronomads looks like a traveler's night under a real sky: deep blue ink with soft light in it, a carved Roman wordmark, a calm book serif, moonlight for titles, and one astral blue that stands for the sky. Pictures are drawn in dots and fine engraved lines. Nothing on the page has a hard edge unless it is a tool or a table.

The live reference is the `/brand` page in the app, and the homepage (`src/app/(site)/page.tsx`) is the first page built in it. Tokens live in `src/app/brand/brand.module.css` until the whole app moves over.

## 1. Principles

1. **Two grounds.** Every section is Void (night) or Marble (moonlit white). Night carries two faint glows, blue and teal, that fade out before the section's edges, plus a breath of grain.
2. **Horizons, never slabs.** Marble rises over night on a wide curve with a thin rim of light, and sets the same way. `site.css` does this for every page by itself.
3. **One accent.** Astral appears once or twice per screen. Ember, the last light on the horizon, belongs to the homepage hero and small lights. Planet colors live inside charts.
4. **Ornament, never outlines.** Every box is an engraved gilt frame (bronze on Marble). A thin rounded outline looks like software.
5. **No pills and no italics.** Choices are dropdowns, tags are plain words with a small star in front, buttons are plaques.
5. **The sky is real.** The Moon is drawn at its true phase, constellations come from star data, and dates are computed. Mystery comes from the real sky.
6. **Dots and fine lines draw pictures.** Stippled Moon and planets, engraved tarot faces, constellations.

## 2. Logo and wordmark

- **Wordmark:** `ASTRONOMADS` in Cinzel 500, all capitals, letter spacing 0.04em, with an inline cut: each letter is solid white, with a thin line in the ground color (about 1.2% of the size) cut just inside its strokes, 0.028em to the right, like letters carved in marble.
- **Sizes:** 24px in navigation, 56 to 96px in a hero, full width (about 10.6vw) as a footer signature.
- **Clear space:** the height of the letter O on every side.
- **Grounds:** white on Void, black on Marble. Never on Astral, never on a photo.
- **Symbol:** a carved Roman "A" inside an orbit ring, with a four-point star traveling on the ring at the upper right (the nomad in the sky). The star may be Astral; everything else is one color.
- **Lockup:** symbol left, wordmark right, symbol 1.55 times the wordmark's height, gap a quarter of the symbol.
- **App icon:** the symbol on a black rounded square, heavier ring, no carved cut. Favicon is `src/app/icon.svg`.
- **Small sizes:** below about 24px tall, drop the carved cut (`cut={false}`).
- **Files:** `public/brand/` holds wordmark, symbol and lockup in white and black, plus `icon.svg`. All are vector paths made from Cinzel 500 (SIL Open Font License), so they need no font. Rebuild with `node scripts/build-logo.mjs <Cinzel-500.ttf>` then `node scripts/write-logo-files.ts`. In the app, use `Logo` from `src/components/Logo.tsx`.

## 3. Color

| Token | Value | Use |
|---|---|---|
| `--void` | `#090B18` | Dark sections, text on Marble |
| `--marble` | `#F5F3F8` | Light sections, text on Void |
| `--moon` | `#F3ECDC` | Moonlight: titles, fine lines and the main button on Void |
| `--ember` | `#E6A889` | The last light on the horizon |
| `--astral-soft` | `#B3AEFF` | Astral text on Void |
| `--astral` | `#6A62F7` | The one accent: statement lines on Marble, primary buttons, accent dot fields |
| `--astral-ink` | `#4B42E0` | Astral text on Marble when it must pass contrast at small sizes |
| `--stone` | `#A9ABC2` | Secondary text on Void |
| `--ash` | `#5A5A6E` | Secondary text on Marble |
| `--rule-void` | `rgba(255,255,255,.22)` | Hairlines on Void |
| `--rule-marble` | `rgba(0,0,0,.14)` | Hairlines on Marble |
| `--glass` | `rgba(255,255,255,.5)` + `blur(7.5px)` | Floating navigation only |

Contrast: use `--astral-ink` for small Astral text on Marble and `--astral-soft` for Astral text on Void.

Planet, element and aspect colors keep their current tokens (`--p-*`, `--el-*`, `--asp-*`) and appear only inside charts and planet tables.

## 4. Typography

All fonts are free on Google Fonts.

| Role | Font | Size / line height | Tracking | Notes |
|---|---|---|---|---|
| Wordmark, signature | Cinzel 500 | 24 to 96px, footer 13vw | 0.04em | All capitals, inline cut |
| Hero headline | EB Garamond 400 | 36 to 56px / 1.05 | -0.01em | White on Void |
| Statement | EB Garamond 400 | 40 to 48px / 1.05 | -0.01em | Astral on Marble, once per page |
| Section title | EB Garamond 400 | 48px / 1.05 | -0.01em | |
| Card title | EB Garamond 400 | 24px / 1.2 | 0 | |
| Quote | EB Garamond 400 | 24px / 1.0 | 0 | |
| Interface text | Garamond Text 400 | 13 to 21px / 1.45 | 0 | EB Garamond drawn 18% larger (`--text`) |
| Long articles | Newsreader 400 | 19.5 to 22px / 1.8 (`--read-size`) | 0 | `--read`, a 700px column in the middle of the page, about 70 characters a line. The opening paragraph is a step larger |
| Label, eyebrow | Cinzel 500 | 13 to 15px / 1.4 | 0.07 to 0.14em | Capitals in gilt, a star on each side |
| Navigation, buttons | EB Garamond 500 | 20px / 1 | 0 | Sentence case |
| Numbers of sections and steps | Cinzel | 15 to 17px | 0.06em | Roman numerals (`src/lib/roman.ts`) |

Rules: Garamond for everything except long articles, which read in Newsreader: plain, with no ornate first letters. No code font and no italics on brand pages. EB Garamond and Newsreader are served from `public/fonts`.

## 5. Layout and spacing

- **Grid:** 4px base. Side gutter 20px on phones, 20 to 32px on desktop. Full-bleed sections, content up to 1440px.
- **Section rhythm:** 120px padding top and bottom on desktop, 72px on phones. Each section opens with a label (`PRACTICE AREAS` style), then a serif title, then content.
- **Two-column story:** text on the left (up to 620px), dot imagery bleeding off the right edge.
- **Corners:** frames have scooped, engraved corners, sections curve like a horizon, windows have arched tops. Controls are square. Nothing is a pill.
- **Shadows:** light, never boxes: the rim of a horizon, a glow behind the Moon, the lift under a tarot card.

## 6. Components

**Ornament.** Drawn by `node scripts/ornaments.mjs` into `public/ornaments/` (never edit the SVG files by hand), and used through variables that change with the ground: `--frame`, `--frame-s`, `--plaque`, `--crest`, `--foot`, `--sunburst`, `--gilt`.
- Large frame (`.nm-bracket`): scrollwork corners, beaded sides, a moon crest above and a sun below. For heroes and main cards.
- Small frame: `border: 1px solid transparent; border-image: var(--frame-s)` with at least 30px of padding. For cards in a grid. Over a photo, put it on `::after`. Never write `border:` after it, which removes it.
- A night panel inside a Marble section takes the class `nm-brass`, so its ornament stays gold.

**Dropdowns** (`src/components/OrnateSelect.tsx`, and `_market/JumpSelect.tsx` when each choice is a page). For every choice between a few options.

**Header.** A night plaque at the top. Inside it the two grounds swap, so the menus are night too. A star rises over the word under the pointer.

**Tarot cards** (`src/components/sky/TarotCard.tsx`). Our own line engravings (the Moon, the Sun, the Lovers) in moonlight on night, in an arched window.

**The zodiac ring and sign figures** (`src/components/sky/ZodiacRing.tsx`). The twelve real constellations, on an astrolabe ring or alone.

**The Moon** (`src/components/sky/StippleMoon.tsx`). Stippled, with its real seas and ray craters, lit at the phase angle it is given.

**Buttons.**
- Moon (`.nm-btn-moon`): moonlight plaque with dark text, the main button in the homepage hero.
- Primary: Astral plaque, white 20px Garamond, 52px tall. On hover it glows and a star slides out on each side.
- Secondary: a night plaque on Void, a clear one with a bronze line on Marble.
- Press: scale 0.97. No other button styles.

**Fields.** Square, a fine line, 19px Garamond. Focus: a gilt line and a soft glow.

**Cards.** Ornate frame, Garamond title and text.

**Quotes.** Ornate frame, serif quote 24px, attribution 16px below.

**Footer signature.** The wordmark across the full width, Astral dot field behind, links in one row underneath.

**Chart wheel.** On Marble: black rings and lines. On Void: white rings and lines. Planet colors stay as they are. The wheel never sits on a shadowed card.

## 7. Imagery: stippled point clouds

- **Subjects:** classical busts and statues, planets, constellations, star fields. Always our own renders.
- **Source for statues:** public-domain 3D scans of classical sculpture from museum open-access collections, sampled into points. Check each file's license before use.
- **Dots:** 1.5 to 3px, density follows light and form (dense on lit faces, sparse in shadow).
- **Color:** white on Void, black on Marble, Astral on Void for the sky and the footer.
- **Motion:** slow drift or rotation (a full turn in 60 seconds or more), stops under reduced motion.

## 8. Motion

- Headlines rise in word by word (85ms per word, 850ms each).
- **Scroll:** motion is tied to the scroll with CSS scroll timelines, so it plays forward and back and needs no script. Boxes rise (`animation: var(--rise)`), frames unfold, titles are unveiled, tarot cards are dealt, constellations draw themselves, the traveler walks the dune. Browsers without scroll timelines, and print, show everything in place.
- **Hover:** a warm light follows the pointer inside ornate boxes and links tilt a little (`src/components/sky/Lantern.tsx`), tarot faces move, sunbursts turn, stars appear beside buttons.
- Dot clouds drift slowly; the cursor can gently push nearby dots.
- The zodiac ring turns once in seven minutes, stars twinkle, the Moon's glow breathes. Star fields stop drawing off screen.
- Everything stops under `prefers-reduced-motion`.

## 9. Voice

Short, plain, confident sentences. Talk about the person's sky, not about astrology as a subject. Name things by what people know: "Your chart", "Today", "Compatibility". Labels in capitals, sentences in sentence case.

## 10. Running cost

Fonts (Cinzel, EB Garamond, Geist Mono) are free under the Open Font License. Stippled images are rendered once in the browser from point data. The Moon, dunes, tarot faces and constellations are drawn in code, and the homepage is drawn again on our own server once an hour to keep the Moon's phase true. Adds $0 a month at Beta and Growth.

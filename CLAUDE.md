# Astronomads

An astrology site: free birth charts, a daily sky, compatibility and astrocartography (where on Earth your planets are strongest). Start with `docs/plan.md`.

## Stack
- Next.js (App Router) and TypeScript. Plain CSS with tokens in `src/app/globals.css` and CSS modules.
- Chart math: `src/lib/astro/` on `astronomy-engine` (MIT). Placidus houses, with whole sign houses as the fallback near the poles.
- Cities: `src/data/cities.json`, built from GeoNames (CC BY 4.0) with `npm run cities -- <geonames dir>`.
- Tests: `npm test` (vitest). `npm run lint` type-checks.

## Rule: every build includes its running cost
- Every plan, feature or milestone states what it adds to the monthly bill: servers plus every paid service, Claude tokens included. Give monthly totals at Beta (50k visits a month) and Growth (2M visits a month).
- Mark any price that couldn't be confirmed on the vendor's own page as "check".

## Rule: the math is proven
- Any change to `src/lib/astro/` keeps `npm test` green. Positions are checked against a known chart (Obama, 4 Aug 1961, 19:24, Honolulu): Sun and Moon within 0.1°, angles within 0.2°. Placidus cusps are checked against Swiss Ephemeris at five places (north, south, equator, far north) within 0.1°. The true North Node (`trueNode`, from the Moon's osculating orbit) is checked against Swiss Ephemeris TRUE_NODE on five dates within 0.05°; the South Node is always opposite. The nodes only take conjunctions (orb 5°).
- Birth times go through `localToUtc` with the city's IANA time zone, so historical offsets and daylight saving are right.

## Rule: birth data is sourced
- Never copy birth times from Astrotheme, Astro-Databank (astro.com), Astro-Seek or other chart sites without a license. Every celebrity time keeps its source link and Rodden rating (AA, A, B, C, DD, X, XX).
- `data/celebs/top5500.csv` is the working list (Pantheon 2025, CC BY-SA 4.0).

## Rule: one look
- The brand is Night and Marble (`docs/brand.md`). The homepage (a hero, then sections that send people to Services, the blog, written reports and the free tools; no chart form) and the birth chart (the form at `/chart/new`, the chart at `/chart`; `src/app/(site)/`, with `site.css`, `SiteHeader` (Shop and Services with wide panels on the left, the logo in the middle, Blog, Support, the account menu and the cart on the right; one tap-to-open menu on phones) and `SiteFooter` shared in its layout) already use it, and the chart wheel takes `variant="brand"` there; the pages under `src/app/(app)/` still use the neutral system below until they move over. Use `Logo` for the logo, never typed text. The brand look is a real night: `site.css` gives every `.nm-void` section its soft light and curves every `.nm-marble` section like a horizon, so pages never set pure black or white. Sky drawings live in `src/components/sky/` (`StippleMoon` at the true phase, `ZodiacRing` and `SignFigure` from real star data, `TarotCard`, `Dunes`). The homepage redraws hourly (`revalidate`) to keep the Moon true.
- Neutral oklch tokens in `globals.css`, light by default with a dark theme (`data-theme` plus the system setting, switched by `ThemeToggle`). Never a raw hex in components: chart colors come from `--p-*`, `--el-*` and `--asp-*`.
- Geist for text and headings (bold, tight tracking), Geist Mono for eyebrows, tables and degrees, Noto Sans Symbols for glyphs. Eyebrows read `01 · label` on the neutral pages; on brand pages they are `.nm-label`, Cinzel capitals in gilt with a star on each side, and numbers are Roman (`src/lib/roman.ts`). On brand pages all text is Garamond (`--text` for interface text, `--display` for titles), except long articles, which read in Inter (`--read`, 18.5px, line height 1.75).
- Brand pages have no italics, no pills and no plain outlined boxes. Boxes are engraved frames (`.nm-bracket`, or `border-image: var(--frame-s)`; drawn by `scripts/ornaments.mjs`), choices are dropdowns (`OrnateSelect`, `JumpSelect`), tags are plain words with a star. New boxes also get `animation: var(--rise)` with a `view()` timeline. A CSS module belongs to its own page: never import another page's module for layout, because a class that is removed fails silently.
- Primary buttons are filled with the foreground color, 44px tall, `rounded 8px`. Cards are 16px rounded with a soft border and shadow. One warm accent, `--peak`, used sparingly.
- The chart wheel follows a classic reference layout. Outside a heavy rim: planets, AC and MC as large colored symbols with degree (bold) and minutes (small) in the same color, tied to their exact degree by thin colored lines. Inside, in closed bands: a dense degree scale, a sign ring with large element-colored signs, a house band with Placidus cusp lines, triangle cusp marks and house numbers, and a wide aspect disc (blue trine, light blue dashed sextile, red square and opposition, green tight conjunction). House cusp lines and the AC/MC axes never enter the sign ring.
- Headlines blur in word by word (`reveal-word`), blocks fade up (`fade-up`). Everything stops under `prefers-reduced-motion`.
- Planet, sign, aspect and angle symbols are our own SVG set in `src/components/Glyph.tsx` (24 grid, round 1.6 strokes). Use `Glyph` in pages and `GlyphAt` inside the wheel, never font characters.
- On brand pages the planets are solid, matte symbols (`Glyph3D`, `Glyph3DAt`: a fine line in the planet color on a pale tint of the same color stepping back to the lower right; no shine, glow or dark shadow; square ends and mitered corners), built from the same shapes. Planet, sign and aspect colors there follow the classic chart palette set in `site.css` and the homepage's `.light` block. The wheel is an astrolabe: thin double frame, dotted degree scale, tinted sign ring with spaced sign names, Roman house numerals, starred center. Each planet's line runs straight out from its exact degree, then bends to the symbol. A solid wedge on the frame marks each axis end (AC, DC, MC, IC), and AC and MC get lines with open arrows out to their labels. No browser pop-ups (`alert`, `confirm`, `prompt`).

## Rule: sign pages are real and our own
- Each sign page is its own plain folder, `src/app/(site)/zodiac/<sign>/page.tsx`, rendering the shared `zodiac/_sign/SignPage.tsx`; add a sign by writing its copy file in `src/lib/zodiac/copy/`, then run `node scripts/sign-pages.mjs` (makes the folder and the `SIGN_COPY` index) and `node scripts/og-zodiac.mjs <base url>` (share images). `/zodiac` is the hub. Never use a `[bracket]` route for pages: Hostinger can't serve script files from bracket folders, and the page goes blank in the browser. Facts live in `src/lib/zodiac/signs.ts`.
- The hero is the sign's real constellation (`src/data/zodiac-stars.json`, d3-celestial BSD-3-Clause from Hipparcos, credited on the page), drawn as a star-chart plate with the ecliptic.
- Every date is computed: season start and end from `sunSeason`, the birthday check from `sunSignForDay` (asks for time and city on a cusp day), the live sky from the engine. Famous people come from the Pantheon list, filed under a sign only when their Sun was there all day.
- Long reading text is set in the serif. Each page has metadata, a canonical link, Article, Breadcrumb and FAQ structured data, and a share image made by `node scripts/og-zodiac.mjs <base url> <sign>`; new pages join `sitemap.xml` by themselves.
- `src/lib/zodiac/zodiac.test.ts` checks facts, copy rules, the famous-people filing, and that every written sign has its folder.

## Rule: placement pages are our own and complete
- Placement pages cover every point (ten planets, Ascendant, Midheaven, Part of Fortune, Black Moon Lilith) in every sign and house: `/astrology/<planet>-in-<sign>`, `<sign>-rising`, `<sign>-midheaven`, `part-of-fortune-in-<sign>`, `lilith-in-<sign>`, `<point>-in-<nth>-house` (plain folders, made by `node scripts/placement-pages.mjs` from `src/lib/placements/copy/<slug>.ts`, type `PlacementCopy` with `point` and a `sign` or a `house`; names and slugs in `src/lib/placements/meta.ts`; writers follow `docs/placement-writing.md`). They are drawn by `astrology/_placement/PlacementPage.tsx` in the order of a tarot card meaning page: a plain blog article (no calculators): keywords developed and undeveloped, description, developed and undeveloped (love, career, money, feelings, actions), working with it, cheat sheet, famous people (`famousWith`, only people whose planet held the sign all day), questions, quick links, products. `/astrology` is the hub.
- Every section has a collage plate built in code (`_placement/Scenes.tsx`, SVG and CSS; never generated images): the element's NASA photograph as the backdrop (`public/plates/<element>.webp`, public domain, black and white, tinted with the element color; sources in `public/plates/CREDITS.md`), with black and white cutout stickers stuck on top: a white die-cut edge and drop shadow from an SVG filter, strips of tape, label-maker captions. The planet is its NASA photograph, whole disk and in color (`planet-<name>` stickers: SDO, MESSENGER, Mariner 10, Viking, Cassini, Voyager 2, New Horizons; the Moon from Galileo), otherwise a black vinyl decal of its symbol (angles, Part of Fortune, Lilith); the sign is a vinyl decal, and on house pages the house number in Roman numerals. Objects are public domain pieces from The Met Open Access (CC0), cut out by `scripts/make-stickers.py` (flood fill from the edges over a fitted backdrop, no AI) into `public/stickers/` with sizes in `src/data/stickers.json`: Canova's Venus Italica and Cupid and Psyche (love), a gold wreath and an old key (career), two ancient coins and a casket (money), a bronze nymph with a shell (feelings), a bronze Pegasus with a doodled arrow to the sign (actions), a peacock with its tail fanned (growth). Pick whole, intact pieces (no missing heads or broken parts) and never tape over a face. Undeveloped is the same collage faded, with cloud, rain and lightning. The hero shows the sign's real constellation with the planet floating over it. `Motion.tsx` reveals sections and flips the keyword cards on scroll and draws a reading progress bar. All motion stops under `prefers-reduced-motion`.
- Keywords sit on two tarot cards over the element's photograph: "Developed" is dealt upright, "Undeveloped" is dealt reversed and turns upright as it scrolls into view; the words appear one by one and a sheen passes over. Famous people (planets in signs from the noon positions; Lilith in signs from `meanLilith` in `src/lib/astro/lilith.ts`, checked against Swiss Ephemeris MEAN_APOG within 0.15°; none for angles, Part of Fortune or houses, which need birth times) show their faces as small tilted color prints: only photos hosted on Wikimedia Commons under a free license (public domain, CC0, CC BY, CC BY-SA), never fair use, found and cropped by `scripts/celeb-faces.py` into `public/faces/` with author, license and source in `src/data/faces.json`, credited under each face. Run the script after adding placement pages.
- Dignity comes from `dignity()` in `src/lib/placements/facts.ts`. The keyword list and search volumes live in `docs/content-keywords.csv`; the writing order and cost in `docs/content-plan.md`.
- The two sides are always "developed" and "undeveloped" (the fields keep the names `best` and `strained`), and every page says the same placement or aspect carries both: most people show some of each. The word "strain" never appears in any copy.
- `src/lib/placements/placements.test.ts` checks every page's copy rules (no dashes, no "quietly", no "not", no "strain" or "at its best"), its folder, and its depth: over 3,500 words, at least 3 paragraphs of 45 words or more in every section, 4 description and growth paragraphs, 8 questions, and both words developed and undeveloped.

## Rule: aspect pages are our own and proven
- Aspect pages: natal `/astrology/<a>-<aspect>-<b>` (14 points: ten planets, Chiron, North Node, Ascendant, Midheaven; 91 pairs) and synastry `/astrology/synastry-<a>-<aspect>-<b>` (ten planets and the Ascendant; 55 pairs), seven aspects each (conjunct 8°, sextile 4°, square 6°, trine 6°, opposite 7°, quintile 2°, bi-quintile 2°). Plain folders made by `node scripts/aspect-pages.mjs` from `src/lib/aspects/copy/<slug>.ts` (type `AspectCopy`; points, aspects, slugs and titles in `src/lib/aspects/meta.ts`; writers follow `docs/aspect-writing.md`), drawn by `astrology/_aspect/AspectPage.tsx` in the placement page order. Natal sides use love, career, money, feelings, actions; synastry sides use attraction, friendship, fights, the long run and each person. `/astrology/aspects` is the hub.
- Every aspect shown on the birth chart, the reading panel and the two-person tools links to its page through `natalAspectHref` and `synastryAspectHref` (a planet on the South Node reads as opposite the North Node).
- `AspectDial` draws the aspect on a zodiac dial (the second point glides to its angle, the line draws in the aspect color, the orb as a band; synastry on two rings). Collage plates show both planets joined by a drawn line in the aspect color with the aspect symbol on top.
- How common each natal aspect is comes from `scripts/aspect-stats.mjs` (astronomy-engine every 6 hours, 1900 to 2025) in `src/data/aspect-stats.json`, with the Neptune and Pluto aspects no one alive has dated from 1400 to 2600. Aspects that can never form in one chart (Sun, Mercury and Venus limits; Ascendant and Midheaven conjunct, opposite or bi-quintile between 60°S and 60°N) get short `never` pages. Famous people come from `famousWithAspect` (planets and North Node only, aspect held all day).
- `src/lib/aspects/aspects.test.ts` checks the copy rules, the same depth as placement pages (never pages over 1,100 words with 6 questions), folders, that never pages match the impossible aspects, the Sun and Moon shares against the hand count, and that the script's node math matches `trueNode`.

## Rule: shop, services and support
- The header (`SiteHeader`) puts Shop and Services on the left with wide panels, the logo in the middle, and Blog (`/learn`, with `/blog` redirecting there), Support, search, the account menu and the cart on the right. Free tools live in the Services panel and the phone menu.
- Search (`SiteSearch`, Ctrl K or "/"): every page from `searchEntries()` in `src/lib/search/entries.ts`, served as a static file at `/api/search` and searched in the browser (no paid service). New kinds of pages join that list.
- Shop (`/shop`): tarot decks from `DECKS` in `src/lib/shop/catalog.ts` and the paid reports. The cart lives in the browser (`src/lib/shop/cart.ts`); `/api/shop/checkout` runs every cart through `cleanCart`, so only catalog prices reach Stripe. Orders live in `shop_orders`; paid orders email the buyer and a packing note to `SUPPORT_EMAIL`.
- Services (`/services`): tarot readers and astrologers (`src/lib/services/readers.ts`, server side in `src/lib/server/marketplace.ts`). Readers show as portrait cards (`_market/ReaderParts.tsx`: their photo from `/api/readers/photo`, shrunk to 600 pixels in the browser and kept in the `photo` column, else their initials on the element photograph; Verified, Founding reader for those who joined before July 2027, and their optional Sun sign). `ReaderBrowser` finds readers by topic (`TOPICS`, `?topic=`), craft, format and price, and shows an invitation while none are live. Profiles book in three steps (format, question, details) with a sticky panel and a phone bar; the join form has a live preview card and shows what the reader keeps. Readers apply at `/services/join` with an account, wait as `pending`, and go live when an admin in `ADMIN_EMAILS` approves them at `/services/admin`. Profiles open at `/services/reader?r=<slug>` (no bracket routes). Bookings pay through Stripe Checkout as destination charges to the reader's connected account, less `PLATFORM_FEE_PERCENT` (20 by default, rounded down by `platformFee`); when paid, the client and the reader each get one email with the other as the reply address.
- Reader payouts use Stripe Connect on the Accounts v2 API (`createReaderAccount`, `onboardingLink`, `accountReady` and `dashboardLink` in `src/lib/server/stripe.ts`; `/api/readers/payouts`): Express Dashboard, recipient configuration with `stripe_transfers`, and we cover fees and losses. A reader is listed and bookable only when approved and `payouts_ready`. `src/lib/server/payouts.test.ts` checks the fee math and the exact Stripe requests.
- Support (`/support`): common questions and a form to `SUPPORT_EMAIL`. Never write a refund or shipping promise the business hasn't set.
- `src/lib/services/market.test.ts` checks the cart, reader applications and bookings.

## Rule: compatibility, today and reports
- `/compatibility` compares two charts with `synastry()` (`src/lib/astro/synastry.ts`): cross-chart aspects at 0.75 orbs and five theme scores (a guide, 8 to 97). Readings: `SYNASTRY` and `THEME_TEXT`. People come from `PersonPicker` (saved chart, account profiles, or new details) and travel in the address (`pairQuery`).
- `/today` is the personal daily horoscope: `transitsAt` and `weekAhead` (`src/lib/astro/transits.ts`) with `TRANSIT_FAST` and `TRANSIT_SLOW` readings, the Moon of the day from `MOON_DAYS`.
- Paid reports (`/reports`, every report in `CATALOG` in `src/lib/reports/catalog.ts`; `PRODUCTS` in `products.ts` is what checkout sells, at the sale price when an item has `sale`). Each has a computed document in `reports/_doc/` (registered in `samples.tsx`), a full sample at `/reports/sample?r=<key>` (the written reading from `public/report-samples/<key>.txt`, then the chart data), and an order page (`reportHref`: `/reports/portrait`, `/reports/synastry`, else `/reports/order?r=<key>`). The Personal Horoscope stays "coming soon" until subscriptions exist. Checkout is Stripe through its REST API (`src/lib/server/stripe.ts`, `STRIPE_SECRET_KEY`); orders live in the `orders` table (`params` holds the forecast month). We never handle card details. `orders.test.ts` runs a whole purchase with Stripe faked.
- Every paid report is written for the buyer and delivered within 48 hours (`DELIVERY_HOURS`). The voice is `docs/report-voice.md` (exact, personal, practical, spiritual and non-dual at the root, our copy rules). The pipeline (`src/lib/server/reportJobs.ts`, one `report_jobs` row per paid order): the computed document is drawn by `/brief` (with each person's birth chart in front, `NatalFacts`) and read as text; Claude (`claude-opus-5-5`, `src/lib/server/reportWriter.ts`, `ANTHROPIC_API_KEY`) writes from `writerRequest` and edits with `editorSystem` through the Batches API; `checkReport` checks chapters, length, copy rules and that every planet-in-sign and date is in the data, with up to two fix passes; then the buyer is emailed (`sendReportReady`). Close to the deadline steps run directly; reports that keep failing go to `review` and `SUPPORT_EMAIL`. The worker runs every few minutes from `src/instrumentation.ts` once `ANTHROPIC_API_KEY` is set (its key comes from `workerKey()`: `WORKER_KEY`, else made from the database password) and on `POST /api/reports/work`. `/reports/view` shows the chart data at once and the written reading when ready. `reportJobs.test.ts` and `writer.test.ts` prove the flow and the checks.

## Rule: calculators are proven and detailed
- Free calculators live at `/tools/<slug>` (plain folders, listed in `src/lib/tools/registry.ts`). Each page is `ToolShell` (hero, calculator, long guide from `src/lib/tools/guides/<slug>.ts`, questions, more tools) around a client calculator built from `tools/_tool/parts.tsx`.
- Timing math is in `src/lib/astro/timing.ts` (sign changes, stations and shadows, solar, lunar and Saturn returns, secondary progressions with solar arc angles, planetary hours, rising signs through a day, monthly ephemeris). `timing.test.ts` checks it against published Mercury stations, London sunrise and sunset, and exact return degrees.
- Readings for the tools: `signDetails.ts`, `returns.ts` and `cycles.ts` in the interpretations folder. `src/lib/tools/tools.test.ts` checks every guide and reading against the copy rules and checks that every guide is detailed.

## Rule: two-person tools and sign pairs
- Sign pair pages: `/compatibility/<a>-and-<b>` for all 78 Sun sign pairings, one plain folder each, made by `node scripts/pair-pages.mjs` from the copy files in `src/lib/compat/pairs/` (type `PairCopy`), rendered by `compatibility/_pair/PairPage.tsx`, listed under the compatibility tool by `PairGrid`.
- Two-person engine: `src/lib/astro/relate.ts`. `relate()` scores love (same as `synastry()`), friendship, work and family on the same 8 to 97 scale; `composite()` (midpoints, Midheaven midpoint kept above the horizon, Placidus from it at the average latitude), `davison()`, `overlays()`, `bestDates()` and `exactHits()`. `relate.test.ts` proves them.
- Readings: `friendship.ts`, `work.ts`, `family.ts` (55 contacts each), `relationship.ts` (composite and Davison), `pairs.ts` (house overlays, big three match, day kinds, couple's year). `src/lib/compat/compat.test.ts` checks all of them and every pair page.
- Celebrity match reads `public/data/celebs.json`, built by `node scripts/celebs-json.mjs` from the Pantheon list at noon UTC. Politicians, soldiers, royalty, religious figures and anyone filed under crime or extremism stay out of the pool.

## Rule: Learn articles are scholarly and proven
- Long reads live at `/learn/<slug>` (plain folders), written in `src/lib/learn/articles/` (type `Article`, listed in `src/lib/learn/index.ts`) and drawn by `learn/_article/ArticlePage.tsx` with our own SVG figures and live tools for the reader's chart. Every article names its sources; never copy or paraphrase another site's article.
- House systems: `src/lib/astro/houses.ts` computes ten systems (Placidus, Koch, Porphyry, Regiomontanus, Campanus, Alcabitius, Equal, Whole sign, Meridian, Morinus). `houses.test.ts` checks every cusp against Swiss Ephemeris within 0.05° at four places. `learn.test.ts` checks depth, sources and the copy rules.

## Rule: accounts are safe and small
- Accounts live in Hostinger MySQL (`src/lib/server/db.ts`, configured by `DB_*` or `DATABASE_URL`; tables are created on first use). Without a database the site still runs and `/account` shows "Accounts open soon".
- Passwords are hashed with scrypt; sessions are random tokens in an httpOnly cookie, stored only as SHA-256 hashes. Reset links are one-use, last one hour, and are built from `SITE_URL`, never from the request.
- Every change request checks the Origin, takes small JSON only, and is rate limited. Errors reach people as one short line; details go to the server log.
- Sign in with Google is our own OpenID Connect flow (`src/lib/server/google.ts`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`): one-time state, PKCE and nonce in a short-lived httpOnly cookie; the ID token comes straight from Google's token endpoint and its issuer, audience, expiry, nonce and verified email are checked. A Google email that matches an account links to it; signed in, it connects to the current account. Google-only accounts have no password until they set one.
- An account holds at most 200 birth profiles (`MAX_PROFILES`), enforced on the server inside a transaction. Accounts can be deleted with every profile.
- Account pages: `/account` (sign in, or your profiles), `/account/settings` (email, password, delete account at the bottom), `/account/reset`. The header's account menu links them; settings never sit on the profiles page.
- `src/lib/server/accounts.test.ts` runs the real routes against MySQL or MariaDB when `TEST_DATABASE_URL` is set. Run it after any change to accounts.

## Rule: readings are our own words
- Every reading on the chart page comes from `src/lib/astro/interpretations/`: what each point means (`POINT_INFO`), each point in each sign (`IN_SIGN`), each planet and node in each house (`IN_HOUSE`), each planet's aspect to the Ascendant and Midheaven (`ANGLE_ASPECT`), and planets or angles sitting on a node (`NODE_CONTACT`, `NODE_ANGLE`, in `nodes.ts`). All of it is original Astronomads copy, never copied or paraphrased from Astrotheme, astro.com, Cafe Astrology, Astro-Seek, Co-Star or a book.
- Clicking any planet, node, AC or MC (wheel, positions list, hero, planet cards) opens `ReadingSheet`, our own panel. `interpretations.test.ts` checks that every entry exists and follows the copy rules (no dashes, no "quietly", no "not", no "strain").

## Warm voice for everything people read

This covers articles, blog posts, landing pages, docs, help text, emails, social posts, release notes and any other prose for readers. Buttons, labels and short UI text keep this file's copy rules, and they stay kind and respectful too.

- Write like a friendly expert helping a smart beginner. Readers should feel welcome, respected and helped, and never lectured or rushed.
- Speak to the reader as "you" and use contractions (you're, it's, don't). Use plain 9th grade words, and explain any term a beginner might not know the first time it shows up.
- Mix short and longer sentences, so the writing flows and explains why. Where another rule here asks for short sentences, mix lengths in prose instead.
- Give every tip a reason in the same or next sentence: "Put easy questions first, so people build momentum before the harder ones." Never write two or more bare commands in a row.
- Offer advice gently with "try", "it helps to", "a good rule is" or "you'll usually want". Keep firm wording for steps that truly must happen.
- Keep linking words such as "so", "that way", "for example" and "here's why". Cut stiff ones such as "Furthermore" and "Moreover".
- Keep honest hedges ("usually", "often", "in most cases") when they're true.
- Say kindly when a step is tricky or slow, and describe mistakes with care ("It's easy to...", "A common slip is..."). Never scold, mock or talk down to the reader.
- Be fair to other companies and say what they do well.
- Open with what the reader will gain. End with one helpful next step and a friendly closing line.
- Avoid "not X, Y" and "X, not Y" patterns, groups of three used for rhythm, the word "quietly", hype words (delve, unlock, leverage, seamless, robust, game-changer, supercharge), chatbot lines ("Great question", "Let's dive in"), sarcasm, "obviously", "simply", ALL CAPS and stacked exclamation points.
- Before you finish, reread the piece as a new reader would. Rewrite any line that sounds cold, bossy or scolding, and check that every fact, number, link and heading is still there.

## Article headings are plain labels, with a few natural questions

This covers every H2 and H3 in articles: blog posts, guides, comparisons, alternatives, reviews, pricing posts, free-tool guides and help articles. Landing pages, product pages and UI text keep their own rules. Clio's and Zapier's articles both work this way.

- Use a question only where a reader would naturally ask one: What is X? Why is X important? How does X work? Is X worth it? How much does X cost? Which should you choose? That's usually 1 to 4 in an article, mostly near the top.
- Name everything else plainly: "Lead capture best practices", "Common lead capture mistakes", "Types of lead capture", "The 8 best Typeform alternatives in 2026", "When to stay with Mailchimp".
- In comparisons, name the topic: "Semrush vs Ahrefs keyword research", "Semrush vs Ahrefs pricing". In reviews and pricing posts, name the part or the plan: "Ahrefs Lite plan ($129 a month)".
- Under a "how to" or "mistakes" section, let each H3 say the advice or the mistake itself: "Fix links that point to dead pages", "Treating estimates as exact".
- Put the article's keyword, or a close form of it, in a few main headings, where it reads naturally. Repeating it is fine.
- Plain is right. Never reword a heading to sound fresh or clever, and never write about searchers or the article itself ("Why people look for...", "How we chose...").
- Answer or explain the heading in the first sentence or two under it. If the section covers something else, change the heading. Under a label, don't open with "Yes" or "No", because nobody asked a question.
- FAQ entries are always questions, and none of them repeats a heading.

| Don't write | Write |
|---|---|
| What are the best practices for lead capture? | Lead capture best practices |
| What are common robots.txt mistakes? | Common robots.txt mistakes |
| Semrush vs Ahrefs: which is better for keyword research? | Semrush vs Ahrefs keyword research |
| How people look for a lawyer | Keyword research for law firms |
| Summary: best GEO tools | The best GEO tools |
| How we chose the best GEO tools | What makes the best GEO tool? |

Numbered points ("1. Keep the form short"), step names ("Step 2: ...") and "How to ..." headings are fine. Keep the site's usual capitalization. This rule wins over any skill or guide that asks for all-question, benefit-led or clever article headings.

## Make articles interesting to read

Headings stay plain (see the rule above). The interest goes in the text under them. These habits come from studying a law firm SEO guide by Clio, a legal software company, that explains a dry topic well. We borrow its methods and never its sentences.

- **Open with the reader's goal and what's at stake.** Say what they want and what happens without it, then list what they'll be able to do by the end ("By the end of this guide, you'll know how to...").
- **Answer first, then add the interesting part.** Start each section with a straight answer, then give the catch, the reason or the exception.
- **Follow one example the whole way.** Pick one realistic reader, such as a three-lawyer family firm in Tucson, and bring them back in most sections. Say it's made up the first time.
- **Get inside someone's head.** Write out the questions their customer is silently asking, in that person's own words: "Can I afford this? Will they call me back?"
- **Compare new ideas to everyday things.** One short comparison per hard idea is plenty: "A backlink works a bit like a referral from another lawyer."
- **Ask the reader's next question for them.** A line like "So how do you pick the first page?" carries people from one section to the next. Use it a few times per article.
- **Put numbers in the reader's world.** "$30,000 a year" becomes real as "six extra clients at $5,000 each". Name the source of every outside number.
- **Show the thing.** Give a real title tag, a message to copy or a before and after. If a paragraph has only advice in it, add an example.
- **Drop tips where they're needed.** A short "Tip:" with one useful detail beats a list of tips at the end.
- **Say the honest part.** Tell people what's slow, what may not work and when they don't need this at all. It's often the line they remember.
- **Offer the fork in the road.** Say who can do it alone, who should get help, and which warning signs to look for when hiring.
- **Keep paragraphs to one to three sentences,** and let an aside in brackets sound like a person now and then.

Interest never comes from made-up facts, quotes, clients or results. It also doesn't need hype, worn phrases ("a marathon, not a sprint"), jokes about people or a long story before the answer.

| Flat | Interesting |
|---|---|
| Reviews are important for local rankings. | Two firms sit side by side on the map. One has 4 reviews and the other has 60. Which one would you call first? |
| SEO takes several months. | Plan for several months. That's hard when the bill arrives every month, so agree now on what you'll check at day 30, 60 and 90. |
| Practice area pages should be detailed. | Someone facing a custody hearing wants to know what happens next. Tell them, in order, and your page has already helped. |

Before you finish, read the first two sentences of every section. If a reader could guess them without opening the article, add an example, a number or the honest catch.

### List posts and reviews

These come from studying Zapier's list of IT automation software. A brand's own list-post rules win where they differ.

- **Have a point of view.** Say who would love this tool, who would get annoyed with it, and what surprised you. A page of features leaves the reader to work that out alone.
- **Only claim what really happened.** Write "we tested" when someone on the team used it. Otherwise say how you looked: help docs, demo videos, plan pages, user reviews. Zapier's writer admits which way it was, and it makes the rest easier to trust.
- **Open every entry differently.** Start with a first impression, a moment the reader knows, an everyday comparison or the one thing that sets it apart. Then read all the first sentences in a row. If they all say "X is a tool that...", rewrite them.
- **Show one job from start to finish.** Follow one request, order or prompt through the tool, so people can picture using it.
- **Give every drawback a consequence.** "Slack alerts start on Pro" becomes "Slack alerts start on Pro, so on Starter someone has to remember to log in."
- **Compare the entries with each other by name.** "It costs more than Otterly.ai, and you get unlimited seats for it" helps more than two separate descriptions.
- **Say early where our own product stops.** Name the job it doesn't do before you list the ones it does.
- **Explain each thing you judged by the headache it prevents.** "Ease of use" means little until you say what happens when a team gives up on a new tool.
- **Keep the parts the same and the prose different.** Every entry gets a picture, short pros and cons, a few short paragraphs and the price. The order never changes, so people can skim, and the writing does.
- **Go easy on jokes.** One light comparison every few entries is plenty, and it should explain something.

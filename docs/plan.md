# Astronomads plan

## v1: birth chart features

| Feature | Status |
|---|---|
| Free birth chart: wheel, planets, Placidus houses, aspects, aspect grid | Built |
| Unknown birth time mode | Built |
| Big three (Sun, Moon, Rising) | Built |
| Daily sky: Moon phase and sign, contacts with your chart | Built |
| City search with historical time zones | Built |
| Saved chart (on this device) | Built |
| Accounts: email and password, up to 200 saved birth profiles | Built (needs the Hostinger database set up) |
| Readings: points, signs, houses, AC/MC aspects, lunar nodes | Built |
| Compatibility (two charts, five scores) | Built |
| Personal daily horoscope (transits to your chart) | Built |
| Paid reports: Birth Chart Portrait $39, Compatibility Report $29 (Stripe) | Built (needs the Stripe key) |
| Free calculators at `/tools`: big three with share card, Moon sign, rising sign, elements and modes, chart ruler, Venus and Mars, retrograde checker, transits for any date with monthly ephemeris, solar return, lunar return, Saturn return, progressions, planetary hours | Built |
| Two-person tools: big three match, friendship, work, parent and child, composite, Davison, synastry double wheel, celebrity match, couple's year ahead, best dates | Built |
| Sign compatibility pages: all 78 Sun sign pairings | Built |
| Header: Shop and Services left, logo center, Blog, Support, account and cart right | Built |
| Shop (`/shop`): tarot decks with a cart and Stripe checkout with shipping address, plus the two astrology readings | Built (needs the deck list, photos, prices and fulfilment) |
| Services (`/services`): tarot reader and astrologer directory, reader sign up and profile, admin approval, paid bookings with emails to both sides | Built (needs Stripe, the database and `ADMIN_EMAILS`) |
| Support (`/support`): common questions and a contact form to the support inbox | Built (needs the mailbox) |
| Reader payouts through Stripe Connect (Accounts v2, Express Dashboard, destination charges, `PLATFORM_FEE_PERCENT`) | Built (needs Connect turned on in Stripe) |
| Reviews and ratings, live chat by the minute | Next |
| Placement pages (`/astrology/<planet>-in-<sign>`), plain blog articles laid out like a tarot card meaning page, with the `/astrology` hub; all 12 Moon signs written | Built (108 more planet in sign pages to write, see `docs/content-plan.md`) |
| Astrocartography map | Next |
| Sign and Learn pages for SEO | Next |
| Celebrity charts | After the birth time data is settled |

Publishing plan, sky events and tool launch months for December 2026 to December 2027: `docs/content-calendar.md`.

## Build order

| Week | Work |
|---|---|
| 1 | Chart engine, city search, wheel, chart page, daily page (done) |
| 2 | Share card, accounts, saved charts |
| 3 | Compatibility, longer reading texts |
| 4 | Astrocartography map |
| 5 | Sign and Learn pages, launch |

## Celebrity birth times
- Working list: `data/celebs/top5500.csv` (2,000 Modern, 3,000 All-time, 500 Historical).
- Web research of the top 300 found 11 sourced times (under 4%). Most times online are copies of Astro-Databank or Astrotheme with no original source.
- Astro-Databank license SADBY5: USD 979.30 for 5 years (confirmed on the astro.com shop). About 40% of the list would get rated times. Rules: back-link to Astro-Databank on each page, update every 6 months, no bulk export, `relationships` and `events` may not be shown.
- Gauquelin data (CURA): professional license needed, price on request.

## Monthly running cost

Hosting is Hostinger Cloud Startup (Node.js web app), see `docs/deploy-hostinger.md`. Accounts use the MySQL database and the email mailbox that come with the plan, so they add nothing to the bill.

| Item | Beta (50k visits a month) | Growth (2M visits a month) |
|---|---|---|
| Hostinger Business web hosting | ~$3.50 to $4 intro, ~$17 at renewal (check) | Move to Hostinger Cloud: ~$10 to $30 (check) |
| Accounts database (Hostinger MySQL, included in the plan) | $0 (check) | $0 (check) |
| Reset emails (Hostinger mailbox over SMTP, included in the plan) | $0 (check) | $0 (check; Hostinger caps daily sending per mailbox) |
| Stripe | $0 a month; about 2.9% + $0.30 per sale (check) | same |
| Claude tokens | $0 (reading texts, guides and pair pages are written once, about $45 one-time, check) | $0 |
| Celebrity data (`public/data/celebs.json`, about 470 KB, about 230 KB compressed, served once per visitor who opens the celebrity match) | $0 | $0 (check the plan's bandwidth) |
| Calculators (`/tools`, math runs in the visitor's browser) | $0 | $0 |
| Chart engine (astronomy-engine, MIT), cities (GeoNames), fonts (Google Fonts) | $0 | $0 |
| **Total with accounts** | **~$4 to $17** | **~$10 to $30** |

### Added by the shop, services and support

No new server or paid service. Readers, bookings and shop orders use the same MySQL database, and their emails go through the same Hostinger mailbox.

| Item | Beta (50k visits a month) | Growth (2M visits a month) |
|---|---|---|
| New tables (readers, bookings, shop orders) in Hostinger MySQL | $0 (check) | $0 (check) |
| Booking, order and support emails (Hostinger mailbox) | $0 (check) | $0 (check; a busy month may pass the daily send cap, then a sender such as Resend at about $20 a month, check) |
| Stripe on decks and bookings | about 2.9% + $0.30 per sale (check) | same |
| Deck stock, printing and postage | paid per order from the sale price, not a monthly fee | same |
| Claude tokens | $0 | $0 |
| **Change to the monthly total** | **$0** (still ~$4 to $17) | **$0 to ~$20** (~$10 to $50) |

### Added by reader payouts (Stripe Connect)

No new server. Stripe charges the platform for Connect when we set the readers' fees (check stripe.com/connect/pricing): about $2 a month for each reader who gets paid that month, plus about 0.25% + $0.25 for each payout to their bank (check). Card fees on bookings stay as before and come out of our fee.

| Item | Beta (50k visits a month, say 20 active readers) | Growth (2M visits a month, say 300 active readers) |
|---|---|---|
| Connect active accounts, ~$2 each (check) | ~$40 | ~$600 |
| Payouts, ~0.25% + $0.25 each, about 4 a month per reader (check) | ~$20 plus 0.25% of reader earnings | ~$300 plus 0.25% of reader earnings |
| Claude tokens | $0 | $0 |
| **Change to the monthly total** | **~$60** (~$64 to $77 in all) | **~$900** (~$910 to $950 in all) |

These costs grow only with readers who earn that month, so the platform fee covers them as long as each reader takes a few bookings.

### Added by placement pages

Static pages, so no new server cost: $0 a month at Beta and at Growth. Their pictures are collages built in code from public domain cutouts (The Met Open Access, CC0, and NASA; about 300 KB of stickers) over four public domain NASA photographs (about 280 KB), all cached after the first page, so there is no image service to pay for. Famous people's portraits are free-licensed Wikimedia Commons photos, about 6 KB each (about 0.8 MB for the 137 on the Moon pages). At Growth the photos add a few GB of monthly bandwidth, inside the hosting plan (check). Writing them is a one-time Claude cost of about $0.16 a page on Claude Opus 5.5, or $0.08 through the Batch API (Anthropic price list; see `docs/content-plan.md`): about $19 for all 120 planet in sign pages. Keyword volumes from DataForSEO cost about $0.27 a refresh.

Optional: Astro-Databank SADBY5, about $16 a month spread over 5 years. Domain renewal about $10 to $15 a year.

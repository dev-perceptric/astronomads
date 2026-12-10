# Astronomads

Birth charts drawn in light, the daily sky, and where on Earth your stars land.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Check it

```bash
npm test
npm run lint
npm run build
```

## What's here
- `/` Birth details form and an example chart
- `/chart` The birth chart: wheel, big three, placements, aspects and element balance. Reads `?n=&d=&t=&c=` (name, date, time, GeoNames city id) or the chart saved on this device
- `/today` Moon phase and sign, what to lean into and let go of, today's contacts with your chart, and the sky now
- `/shop` Tarot decks and astrology readings, with `/cart`
- `/services` Tarot readers and astrologers: browse, book and pay; `/services/join` to become a reader
- `/support` Common questions and a contact form
- `/api/cities?q=` City search, `/api/cities?id=` one city

## Data
- City data © GeoNames, CC BY 4.0.
- `data/celebs/top5500.csv`: famous people list from Pantheon 2025 (Datawheel, CC BY-SA 4.0), with researched birth times and sources.

## Deploy

The site runs on the OVH server (149.56.19.140). Every push to `claude/magical-bohr-eqys37` runs
`.github/workflows/build-images.yml`: it builds the image (`Dockerfile`), publishes `ghcr.io/dev-perceptric/astronomads-web`,
and the server's autodeploy container restarts the site within 5 minutes. The run then checks the server shows the new
commit at `/version.json`. On the server the site lives in `/docker/astronomads-web/` (`deploy/docker-compose.yml`), behind
Traefik, with its MariaDB database in the same compose project. The settings are in `.env` (and `.env.db` for the
database) in that folder, never in the repo.

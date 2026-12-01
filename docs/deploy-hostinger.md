# Deploy to Hostinger

Astronomads runs as a Hostinger **Node.js web app** (Next.js with a server, for city search). It needs the **Business** web hosting plan or a Cloud plan. Premium and Single plans can't run it.

## First deploy

1. In hPanel: **Websites → Add Website → Node.js web app**.
2. **Connect with GitHub**, pick `dev-perceptric/astronomads`, and set **Branch** to the branch you want live.
3. Check the settings Hostinger fills in:
   - Framework: **Next.js**
   - Node version: **22** (20 or newer is required; `package.json` asks for 20+)
   - Build command: `npm run build`
   - Output directory: `.next`
   - Hostinger turns on Next.js standalone mode itself and starts the server. Nothing to add.
4. Environment variables: none needed to run the site. Accounts need the ones below.
5. **Deploy**. The build takes about 1 to 2 minutes (the limit is 15).
6. Open the temporary address Hostinger gives you and check: the home page, drawing a chart, city search, and the Today page.

## Your domain

1. Point the domain at Hostinger: set Hostinger's nameservers at your registrar (simplest), or add A records for `@` and `www` to the hosting IP shown in hPanel. Changes can take up to 24 to 48 hours.
2. Attach the domain to the Node.js app in hPanel.
3. **Security → SSL → Install SSL** (free, renews by itself), then turn on **Force HTTPS**.

## Turn on accounts

Accounts (sign in, up to 200 saved birth profiles) need a MySQL database. The site runs without one, and the account page shows "Accounts open soon" until it is set up.

1. hPanel → **Databases → MySQL Databases**: create a database and a user. Note the database name, user name and password.
2. Open the Node.js app's dashboard → **Environment variables** and add:
   - `DB_HOST` = `127.0.0.1` (use this, not `localhost`)
   - `DB_PORT` = `3306`
   - `DB_NAME`, `DB_USER`, `DB_PASSWORD` = the values from step 1

   Or one `DATABASE_URL` = `mysql://USER:PASSWORD@127.0.0.1:3306/NAME` in place of the five.
3. For password reset emails: hPanel → **Emails**, create a mailbox such as `hello@astronomads.com`, then add:
   - `SMTP_HOST` = `smtp.hostinger.com`
   - `SMTP_PORT` = `465`
   - `SMTP_USER` = the mailbox address
   - `SMTP_PASS` = the mailbox password
   - `MAIL_FROM` = `Astronomads <hello@astronomads.com>` (optional)
   - `SITE_URL` = `https://astronomads.com` (the reset links point here)
4. Redeploy (or restart the app). The tables are created by themselves on the first request.
5. Check: open `/account`, create an account, add a profile, sign out and back in. Then use "Forgot your password?" and confirm the email arrives.

## Turn on Sign in with Google

The Google button shows only when these two settings exist. Cost: $0 (Google sign-in is free).

1. Open https://console.cloud.google.com and create a project named `Astronomads`.
2. **APIs & Services → OAuth consent screen** (Google Auth Platform): choose **External**, app name `Astronomads`, your support email, and add `astronomads.com` as an authorized domain. Scopes: `openid`, `email`, `profile` only (these need no Google review). Then **Publish app** so anyone can sign in.
3. **Credentials → Create credentials → OAuth client ID → Web application**:
   - Authorized JavaScript origins: `https://astronomads.com`
   - Authorized redirect URIs: `https://astronomads.com/api/auth/google/callback`
4. Copy the **Client ID** and **Client secret** into the app's Environment variables in hPanel:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `SITE_URL` = `https://astronomads.com` (already there if reset emails are set up)
5. Redeploy. The account page shows **Continue with Google**.

## Turn on paid reports (Stripe)

The report pages show "On sale very soon" until Stripe is set up. Cost: no monthly fee; Stripe takes about 2.9% plus 30 cents per card sale (check stripe.com/pricing).

1. Create an account at https://dashboard.stripe.com and finish the business details so you can take live payments.
2. **Developers → API keys**: copy the **Secret key** (starts with `sk_live_`). For a test run first, use the test key (`sk_test_`) and the card 4242 4242 4242 4242.
3. In hPanel → the app's **Environment variables**, add `STRIPE_SECRET_KEY` with that key. `SITE_URL` must be `https://astronomads.com` (the return links are built from it).
4. Redeploy. Buy a report once to check: Stripe's page opens, you return to the report, and the link arrives by email (if the mailbox is set up).

## Turn on the shop, reader bookings and support

These use the same Stripe key, database and mailbox as above. Add in hPanel → **Environment variables**:

- `ADMIN_EMAILS` = the account emails that may approve readers at `/services/admin` (comma separated).
- `SUPPORT_EMAIL` = where support messages, new reader applications and packing notes go (defaults to `SMTP_USER`).
- `SHIP_COUNTRIES` = two letter country codes decks ship to (defaults to `US,CA,GB,AU,NZ,IE`).

Tarot decks go in `src/lib/shop/catalog.ts` (`DECKS`), with photos in `public/shop/`. The cart checks out only while at least one deck is in stock.

## Turn on reader payouts (Stripe Connect)

Readers get paid through Stripe Connect. Each booking is a destination charge: the client pays Astronomads, Stripe moves the reader's share to their connected account right away, and we keep the platform fee. A reader shows in the lists and takes bookings only once they are approved and their payouts are ready.

1. In the Stripe Dashboard, open **Connect** and finish the platform setup: choose a marketplace, complete the **platform profile**, and accept responsibility for connected account losses (we cover Stripe fees and negative balances on reader accounts).
2. **Connect → Settings → Onboarding**: add the Astronomads name, color and icon. Turn on the payout countries you want (the site offers the US, Canada, the UK, the EEA and Switzerland, where Stripe supports cross-border payouts; check each one in the Dashboard).
3. If your account asks for it, turn on **Accounts v2** under **Settings → Early access**.
4. Add `PLATFORM_FEE_PERCENT` in hPanel (our share of each booking, a whole number from 0 to 90; 20 if unset). `STRIPE_API_VERSION` is optional and pins the version sent to the Accounts v2 API (default `2026-11-18.endive`).
5. Test in a sandbox first: apply as a reader, approve yourself at `/services/admin`, set up payouts with Stripe's test data, then book yourself from a second account with card 4242 4242 4242 4242. The payment shows in the Dashboard with a transfer to the reader's account.

Refunds: refund the payment in the Stripe Dashboard and tick **Reverse transfer** (and **Refund application fee** for a full refund), so the reader's share comes back too.


## After that

- Every push to the connected branch rebuilds and redeploys by itself.
- Build logs for the last 10 builds are in the app's dashboard.
- Apps sleep after a while with no visitors, so the first visit after a quiet spell is slower while it wakes.

## Checked before deploying

The app was built and run in standalone mode, the same way Hostinger runs it: the home and chart pages load, and city search and city lookup by ID answer from the bundled GeoNames data.

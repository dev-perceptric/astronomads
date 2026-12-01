import type { NextRequest } from 'next/server';
import { allow } from '@/lib/server/auth';
import { dbConfigured } from '@/lib/server/db';
import { siteUrl } from '@/lib/server/google';
import { currentUser, fail, json, readBody, serverError } from '@/lib/server/http';
import { payoutAccount, savePayoutAccount, setPayoutsReady } from '@/lib/server/marketplace';
import { accountReady, createReaderAccount, dashboardLink, onboardingLink, stripeConfigured } from '@/lib/server/stripe';
import { isPayoutCountry } from '@/lib/services/readers';

/** The reader's payout status, checked with Stripe while onboarding is unfinished. */
export async function GET(req: NextRequest) {
  if (!dbConfigured() || !stripeConfigured()) return json({ enabled: false, payouts: 'none' });
  try {
    const user = await currentUser(req);
    if (!user) return fail('Sign in first.', 401);
    const p = await payoutAccount(user.id);
    if (!p) return fail('Apply to read first.', 404);
    if (!p.account) return json({ enabled: true, payouts: 'none' });
    const ready = await accountReady(p.account);
    if (ready !== p.ready) await setPayoutsReady(user.id, ready);
    return json({ enabled: true, payouts: ready ? 'ready' : 'started' });
  } catch (e) {
    return serverError(e);
  }
}

/**
 * action "start": makes the reader's connected account on first use, then returns a Stripe onboarding link.
 * action "dashboard": returns a sign in link to their Express Dashboard.
 */
export async function POST(req: NextRequest) {
  const r = await readBody(req);
  if (!r.ok) return r.res;
  if (!stripeConfigured()) return fail('Payouts open soon.', 503);
  try {
    const user = await currentUser(req);
    if (!user) return fail('Sign in first.', 401);
    if (!allow(`payouts:${user.id}`, 20, 3600_000)) return fail('Too many tries. Try again in an hour.', 429);
    const p = await payoutAccount(user.id);
    if (!p) return fail('Apply to read first.', 404);
    const back = `${siteUrl()}/services/join`;

    if (r.body.action === 'dashboard') {
      if (!p.account) return fail('Set up payouts first.', 400);
      return json({ url: await dashboardLink(p.account) });
    }

    let account = p.account;
    if (!account) {
      if (!isPayoutCountry(r.body.country)) return fail('Choose the country of your bank account.', 400);
      const made = await createReaderAccount({ email: user.email, name: p.name, country: (r.body.country as string).toUpperCase() });
      await savePayoutAccount(user.id, made.id);
      account = (await payoutAccount(user.id))?.account ?? made.id;
    }
    return json({ url: await onboardingLink(account, `${back}?payouts=back`, `${back}?payouts=retry`) });
  } catch (e) {
    return serverError(e);
  }
}

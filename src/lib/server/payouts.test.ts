import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { feePercent, isPayoutCountry, platformFee } from '@/lib/services/readers';

describe('platform fee', () => {
  it('reads the percent from the environment, with 20 as the fallback', () => {
    expect(feePercent('25')).toBe(25);
    expect(feePercent(undefined)).toBe(20);
    expect(feePercent('abc')).toBe(20);
    expect(feePercent('95')).toBe(20);
    expect(feePercent('-1')).toBe(20);
    expect(feePercent('0')).toBe(0);
  });
  it('rounds our fee down so the reader never gets less than their share', () => {
    expect(platformFee(4500, 20)).toBe(900);
    expect(platformFee(3333, 25)).toBe(833);
    expect(platformFee(1000, 0)).toBe(0);
  });
  it('knows payout countries', () => {
    expect(isPayoutCountry('us')).toBe(true);
    expect(isPayoutCountry('GB')).toBe(true);
    expect(isPayoutCountry('IN')).toBe(false);
    expect(isPayoutCountry(42)).toBe(false);
  });
});

describe('Stripe Connect requests', () => {
  const realFetch = globalThis.fetch;
  const calls: { url: string; init: RequestInit }[] = [];
  let stripe: typeof import('./stripe');

  beforeAll(async () => {
    process.env.STRIPE_SECRET_KEY = 'sk_test_fake';
    globalThis.fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calls.push({ url, init: init ?? {} });
      if (url.endsWith('/v2/core/accounts')) return new Response(JSON.stringify({ id: 'acct_reader1' }));
      if (url.endsWith('/v2/core/account_links')) return new Response(JSON.stringify({ url: 'https://connect.stripe.test/onboard' }));
      if (url.includes('/v2/core/accounts/acct_reader1')) return new Response(JSON.stringify({ id: 'acct_reader1', configuration: { recipient: { capabilities: { stripe_balance: { stripe_transfers: { status: 'active' } } } } } }));
      if (url.endsWith('/v1/accounts/acct_reader1/login_links')) return new Response(JSON.stringify({ url: 'https://connect.stripe.test/express' }));
      if (url.endsWith('/v1/checkout/sessions')) return new Response(JSON.stringify({ id: 'cs_1', url: 'https://checkout.stripe.test', payment_status: 'unpaid' }));
      throw new Error(`unexpected ${url}`);
    }) as typeof fetch;
    stripe = await import('./stripe');
  });
  afterAll(() => {
    globalThis.fetch = realFetch;
  });

  it('makes an Express recipient account that we cover', async () => {
    const a = await stripe.createReaderAccount({ email: 'ada@example.com', name: 'Ada Moon', country: 'GB' });
    expect(a.id).toBe('acct_reader1');
    const call = calls.at(-1)!;
    expect((call.init.headers as Record<string, string>)['stripe-version']).toMatch(/^\d{4}-\d{2}-\d{2}\./);
    const body = JSON.parse(String(call.init.body));
    expect(body.dashboard).toBe('express');
    expect(body.identity.country).toBe('gb');
    expect(body.configuration.recipient.capabilities.stripe_balance.stripe_transfers.requested).toBe(true);
    expect(body.defaults.responsibilities).toEqual({ fees_collector: 'application', losses_collector: 'application' });
  });

  it('links to onboarding, reads readiness and opens the dashboard', async () => {
    expect(await stripe.onboardingLink('acct_reader1', 'https://a.test/back', 'https://a.test/retry')).toBe('https://connect.stripe.test/onboard');
    const body = JSON.parse(String(calls.at(-1)!.init.body));
    expect(body.use_case).toEqual({ type: 'account_onboarding', account_onboarding: { configurations: ['recipient'], return_url: 'https://a.test/back', refresh_url: 'https://a.test/retry' } });
    expect(await stripe.accountReady('acct_reader1')).toBe(true);
    expect(calls.at(-1)!.url).toContain('include=configuration.recipient');
    expect(await stripe.dashboardLink('acct_reader1')).toBe('https://connect.stripe.test/express');
  });

  it('sends the booking to the reader less our fee', async () => {
    await stripe.createCheckout({ token: 'tok', name: 'x', description: 'y', amount: 4500, currency: 'usd', successUrl: 'https://a.test/s', cancelUrl: 'https://a.test/c', payTo: { account: 'acct_reader1', fee: 900 } });
    const form = new URLSearchParams(String(calls.at(-1)!.init.body));
    expect(form.get('payment_intent_data[transfer_data][destination]')).toBe('acct_reader1');
    expect(form.get('payment_intent_data[application_fee_amount]')).toBe('900');
  });

  it('leaves report and shop checkouts unsplit', async () => {
    await stripe.createCheckout({ token: 'tok', name: 'x', description: 'y', amount: 3900, currency: 'usd', successUrl: 'https://a.test/s', cancelUrl: 'https://a.test/c' });
    const form = new URLSearchParams(String(calls.at(-1)!.init.body));
    expect(form.get('payment_intent_data[transfer_data][destination]')).toBeNull();
  });
});

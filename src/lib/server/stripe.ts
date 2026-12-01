/**
 * Stripe Checkout through its REST API (no SDK). Configured by STRIPE_SECRET_KEY.
 * We never see card details: the buyer pays on Stripe's page and comes back to the report.
 */
export const stripeConfigured = () => Boolean(process.env.STRIPE_SECRET_KEY);

const API = 'https://api.stripe.com/v1';

async function stripe<T>(path: string, init?: { method?: string; form?: Record<string, string> }): Promise<T> {
  const waits = [400, 1200];
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`${API}${path}`, {
      method: init?.method ?? 'GET',
      headers: { authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, ...(init?.form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) },
      body: init?.form ? new URLSearchParams(init.form).toString() : undefined,
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) return (await res.json()) as T;
    if ((res.status >= 500 || res.status === 429) && attempt < waits.length) {
      await new Promise((r) => setTimeout(r, waits[attempt]));
      continue;
    }
    throw new Error(`Stripe ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}

export type Session = {
  id: string;
  url: string | null;
  payment_status: string;
  customer_details?: { email?: string | null; name?: string | null; address?: Record<string, string | null> | null } | null;
  collected_information?: { shipping_details?: { name?: string | null; address?: Record<string, string | null> | null } | null } | null;
  client_reference_id?: string | null;
};

export function createCheckout(o: {
  token: string;
  name: string;
  description: string;
  amount: number;
  currency: string;
  email?: string | null;
  successUrl: string;
  cancelUrl: string;
  /** Connect destination charge: the connected account that gets the payment, less `fee` for us. */
  payTo?: { account: string; fee: number };
}): Promise<Session> {
  const form: Record<string, string> = {
    mode: 'payment',
    client_reference_id: o.token,
    'metadata[order]': o.token,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': o.currency,
    'line_items[0][price_data][unit_amount]': String(o.amount),
    'line_items[0][price_data][product_data][name]': o.name,
    'line_items[0][price_data][product_data][description]': o.description,
    success_url: o.successUrl,
    cancel_url: o.cancelUrl,
    allow_promotion_codes: 'true',
  };
  if (o.email) form.customer_email = o.email;
  if (o.payTo) {
    form['payment_intent_data[transfer_data][destination]'] = o.payTo.account;
    form['payment_intent_data[application_fee_amount]'] = String(o.payTo.fee);
    form['payment_intent_data[metadata][order]'] = o.token;
  }
  return stripe<Session>('/checkout/sessions', { method: 'POST', form });
}

export const getSession = (id: string) => stripe<Session>(`/checkout/sessions/${encodeURIComponent(id)}`);

/** A checkout with several lines (the cart), with a shipping address when goods are posted. */
export function createCartCheckout(o: {
  token: string;
  lines: { name: string; description: string; amount: number; qty: number }[];
  currency: string;
  email?: string | null;
  ship: boolean;
  successUrl: string;
  cancelUrl: string;
}): Promise<Session> {
  const form: Record<string, string> = {
    mode: 'payment',
    client_reference_id: o.token,
    'metadata[order]': o.token,
    success_url: o.successUrl,
    cancel_url: o.cancelUrl,
    allow_promotion_codes: 'true',
  };
  o.lines.forEach((l, i) => {
    form[`line_items[${i}][quantity]`] = String(l.qty);
    form[`line_items[${i}][price_data][currency]`] = o.currency;
    form[`line_items[${i}][price_data][unit_amount]`] = String(l.amount);
    form[`line_items[${i}][price_data][product_data][name]`] = l.name;
    if (l.description) form[`line_items[${i}][price_data][product_data][description]`] = l.description;
  });
  if (o.ship) {
    const countries = (process.env.SHIP_COUNTRIES || 'US,CA,GB,AU,NZ,IE').split(',').map((c) => c.trim().toUpperCase()).filter((c) => /^[A-Z]{2}$/.test(c));
    countries.forEach((c, i) => (form[`shipping_address_collection[allowed_countries][${i}]`] = c));
  }
  if (o.email) form.customer_email = o.email;
  return stripe<Session>('/checkout/sessions', { method: 'POST', form });
}

/* Stripe Connect for reader payouts, on the Accounts v2 API (JSON bodies, a pinned API version). */

const V2_VERSION = () => process.env.STRIPE_API_VERSION || '2026-11-18.endive';

async function stripeV2<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const waits = [400, 1200];
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`https://api.stripe.com${path}`, {
      method: init?.method ?? 'GET',
      headers: {
        authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
        'stripe-version': V2_VERSION(),
        ...(init?.body ? { 'content-type': 'application/json' } : {}),
      },
      body: init?.body ? JSON.stringify(init.body) : undefined,
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) return (await res.json()) as T;
    if ((res.status >= 500 || res.status === 429) && attempt < waits.length) {
      await new Promise((r) => setTimeout(r, waits[attempt]));
      continue;
    }
    throw new Error(`Stripe ${res.status}: ${(await res.text()).slice(0, 300)}`);
  }
}

type V2Account = {
  id: string;
  configuration?: { recipient?: { capabilities?: { stripe_balance?: { stripe_transfers?: { status?: string }; payouts?: { status?: string } } } } | null } | null;
};

/**
 * A connected account for a reader: Express Dashboard, able to receive transfers from our balance.
 * We are the seller of record (destination charges), so we cover Stripe fees and any negative balance.
 */
export function createReaderAccount(o: { email: string; name: string; country: string }): Promise<V2Account> {
  return stripeV2<V2Account>('/v2/core/accounts', {
    method: 'POST',
    body: {
      contact_email: o.email,
      display_name: o.name,
      dashboard: 'express',
      identity: { country: o.country.toLowerCase() },
      configuration: { recipient: { capabilities: { stripe_balance: { stripe_transfers: { requested: true } } } } },
      defaults: { responsibilities: { fees_collector: 'application', losses_collector: 'application' } },
      include: ['configuration.recipient'],
    },
  });
}

/** A one-time link to Stripe's hosted onboarding, where the reader adds identity and bank details. */
export async function onboardingLink(account: string, returnUrl: string, refreshUrl: string): Promise<string> {
  const link = await stripeV2<{ url: string }>('/v2/core/account_links', {
    method: 'POST',
    body: { account, use_case: { type: 'account_onboarding', account_onboarding: { configurations: ['recipient'], return_url: returnUrl, refresh_url: refreshUrl } } },
  });
  return link.url;
}

/** True once Stripe lets the account receive transfers, so bookings can pay the reader. */
export async function accountReady(account: string): Promise<boolean> {
  const a = await stripeV2<V2Account>(`/v2/core/accounts/${encodeURIComponent(account)}?include=configuration.recipient`);
  return a.configuration?.recipient?.capabilities?.stripe_balance?.stripe_transfers?.status === 'active';
}

/** A one-time sign in link to the reader's Express Dashboard (balance, payouts, bank details). */
export async function dashboardLink(account: string): Promise<string> {
  const link = await stripe<{ url: string }>(`/accounts/${encodeURIComponent(account)}/login_links`, { method: 'POST', form: {} });
  return link.url;
}

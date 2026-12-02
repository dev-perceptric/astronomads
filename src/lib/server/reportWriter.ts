import Anthropic from '@anthropic-ai/sdk';

/*
 * Claude writes and edits each paid report. Orders go through the Message Batches API (half price, done
 * within 24 hours and usually within one), which fits the 48 hour promise. Close to the deadline the worker
 * calls the API directly instead. Configured by ANTHROPIC_API_KEY.
 */
export const REPORT_MODEL = 'claude-opus-5-5';
const MAX_TOKENS = 64000;

export const writerConfigured = () => Boolean(process.env.ANTHROPIC_API_KEY);

let client: Anthropic | null = null;
const api = () => (client ??= new Anthropic());

export type WriteRequest = { id: string; system: string; user: string };
export type WriteResult = { ok: true; text: string; tokensIn: number; tokensOut: number } | { ok: false; error: string; retry: boolean };

const params = (r: WriteRequest): Anthropic.MessageCreateParamsNonStreaming => ({
  model: REPORT_MODEL,
  max_tokens: MAX_TOKENS,
  thinking: { type: 'adaptive' },
  output_config: { effort: 'high' },
  // The system prompt is the same for every order: cache it.
  system: [{ type: 'text', text: r.system, cache_control: { type: 'ephemeral' } }],
  messages: [{ role: 'user', content: r.user }],
});

const textOf = (m: Anthropic.Message) =>
  m.content
    .filter((b): b is Anthropic.TextBlock => b.type === 'text')
    .map((b) => b.text)
    .join('')
    .trim();

function fromMessage(m: Anthropic.Message): WriteResult {
  if (m.stop_reason === 'refusal') return { ok: false, error: 'refused', retry: false };
  if (m.stop_reason === 'max_tokens') return { ok: false, error: 'ran out of room', retry: true };
  const text = textOf(m);
  if (!text) return { ok: false, error: 'empty reply', retry: true };
  const u = m.usage;
  return { ok: true, text, tokensIn: u.input_tokens + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0), tokensOut: u.output_tokens };
}

/** Sends a batch of writing jobs. Returns the batch id. */
export async function submitBatch(reqs: WriteRequest[]): Promise<string> {
  const batch = await api().messages.batches.create({ requests: reqs.map((r) => ({ custom_id: r.id, params: params(r) })) });
  return batch.id;
}

/** The results of a batch by request id, or null while it is still running. */
export async function batchResults(id: string): Promise<Map<string, WriteResult> | null> {
  const batch = await api().messages.batches.retrieve(id);
  if (batch.processing_status !== 'ended') return null;
  const out = new Map<string, WriteResult>();
  for await (const r of await api().messages.batches.results(id)) {
    const res = r.result;
    if (res.type === 'succeeded') out.set(r.custom_id, fromMessage(res.message));
    else if (res.type === 'errored') out.set(r.custom_id, { ok: false, error: res.error.error.type, retry: res.error.error.type !== 'invalid_request_error' });
    else out.set(r.custom_id, { ok: false, error: res.type, retry: true });
  }
  return out;
}

/**
 * One writing job right away, streamed (long replies would pass the HTTP timeout otherwise). If the model
 * declines, the API's server-side fallback runs the same request on the model it picks.
 */
export async function writeNow(r: WriteRequest): Promise<WriteResult> {
  try {
    const stream = api().beta.messages.stream({ ...params(r), betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' } as unknown as Anthropic.Beta.Messages.MessageCreateParams);
    return fromMessage((await stream.finalMessage()) as unknown as Anthropic.Message);
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError || e instanceof Anthropic.InternalServerError || e instanceof Anthropic.APIConnectionError) return { ok: false, error: e.message, retry: true };
    if (e instanceof Anthropic.APIError) return { ok: false, error: `${e.status} ${e.message}`, retry: false };
    throw e;
  }
}

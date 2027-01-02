import type { Firestore } from 'firebase-admin/firestore';
import { HAIKU_PRICES, HAIKU_LONG_PRICES, HAIKU_LONG_TOKENS, SONNET_PRICES, PRICES, usageCostUsd } from '@/lib/apiBudget';
import { AiRejected, AiUnavailable, mayFallback, refusalReason, type Provider } from '@/lib/ai/budget';
import { inputTokenBound, withoutDocuments } from '@/lib/ai/media';
import { toResponses, fromResponses, type Ask, type Reply } from '@/lib/ai/protocol';
import { AiLedger } from '@/lib/server/aiBudget';

export function hasAiKey() { return !!(process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY); }
export interface Ledger {
  available(provider: Provider): Promise<number>;
  reserve(provider: Provider, usd: number, deadlineMs: number): Promise<(actual: number) => Promise<void>>;
}
const DEADLINE_MS = 180_000;
/** Maintenance agents run on GitHub, so they can wait for a long answer and try once more. Fetch gives up at 300 s and the CLI at 600 s. */
export const AGENT_PATIENCE = { deadlineMs: 290_000, retries: 1, retryWaitMs: 10_000 };
const COUNT_DEADLINE_MS = 30_000;
function authHeaders(provider: Provider, key: string, betas: string): Record<string, string> {
  return { 'Content-Type': 'application/json', ...(provider === 'claude' ? { 'x-api-key': key, 'anthropic-version': '2023-06-01', ...(betas ? { 'anthropic-beta': betas } : {}) } : { Authorization: `Bearer ${key}` }) };
}
function openaiRates() {
  const input = Number(process.env.OPENAI_INPUT_USD_PER_MTOK), output = Number(process.env.OPENAI_OUTPUT_USD_PER_MTOK);
  if (!(input > 0 && output > 0) || !process.env.OPENAI_TEXT_MODEL) throw new AiUnavailable('OpenAI model and verified prices are not configured');
  return { input: input * 2, output: output * 1.5, cacheWrite: input * 2.5, cacheRead: input * 2, webSearch: 0.01 };
}
export function claudePrices(model: string, promptTokens = 0) { return model.includes('haiku') ? (promptTokens > HAIKU_LONG_TOKENS ? HAIKU_LONG_PRICES : HAIKU_PRICES) : model.includes('sonnet') ? SONNET_PRICES : PRICES; }

/** Budgeted regular Messages/Responses calls, including the CLI's tool loop. Never calls the Codex API. */
export class AiSession {
  private ledger: Ledger;
  private heldUsd = 0;
  private queue: Promise<unknown> = Promise.resolve();
  readonly disabled = new Set<Provider>();
  lastProvider: Provider = 'claude';
  lastModel = '';
  constructor(db: Firestore | Ledger, readonly job: string, readonly capUsd: number, private fetcher: typeof fetch = fetch,
    private patience = { deadlineMs: DEADLINE_MS, retries: 0, retryWaitMs: 0 }) {
    this.ledger = 'available' in db ? db : new AiLedger(db, job);
  }
  async allowance(): Promise<number> {
    let total = 0;
    for (const p of ['claude', 'openai'] as const) {
      if (!this.key(p) || this.disabled.has(p)) continue;
      if (p === 'openai') { try { openaiRates(); } catch { continue; } }
      total += await this.ledger.available(p);
    }
    return Math.max(0, Math.min(this.capUsd - this.heldUsd, total));
  }
  private key(p: Provider) { return p === 'claude' ? process.env.ANTHROPIC_API_KEY : process.env.OPENAI_API_KEY; }
  /** `betas`: the caller's anthropic-beta header, sent on to Claude only. */
  create(ask: Ask, betas = ''): Promise<Reply> {
    const next = this.queue.then(() => this.request(ask, betas));
    this.queue = next.catch(() => undefined);
    return next;
  }
  /** Whether to send a failed request to the same provider once more, after a pause. */
  private async again(attempt: number): Promise<boolean> {
    if (attempt >= this.patience.retries) return false;
    await new Promise((resolve) => setTimeout(resolve, this.patience.retryWaitMs));
    return true;
  }
  /** The provider's own input count plus a tenth, since it is an estimate. Infinity when it gives none. */
  private async countTokens(provider: Provider, key: string, body: object, betas: string): Promise<number> {
    const fields = provider === 'claude' ? ['model', 'system', 'messages', 'tools', 'tool_choice', 'output_config'] : ['model', 'instructions', 'input', 'tools', 'tool_choice', 'parallel_tool_calls', 'reasoning', 'text'];
    try {
      const res = await this.fetcher(provider === 'claude' ? 'https://api.anthropic.com/v1/messages/count_tokens' : 'https://api.openai.com/v1/responses/input_tokens', {
        method: 'POST', signal: AbortSignal.timeout(COUNT_DEADLINE_MS), headers: authHeaders(provider, key, betas),
        body: JSON.stringify(Object.fromEntries(Object.entries(body).filter(([k]) => fields.includes(k)))),
      });
      const tokens = res.ok ? (await res.json()).input_tokens : 0;
      return Number.isFinite(tokens) && tokens > 0 ? Math.ceil(tokens * 1.1) : Infinity;
    } catch { return Infinity; }
  }
  private async request(ask: Ask, betas: string): Promise<Reply> {
    ask = withoutDocuments({ ...ask, tools: ask.tools?.map((t) => String(t.type).startsWith('web_search_') ? { ...t, max_uses: 1 } : t) });
    const bound = inputTokenBound(ask);
    // Every provider's reason, so the log names the first failure and not only the last.
    const reasons: string[] = [];
    for (const provider of ['claude', 'openai'] as const) {
      const key = this.key(provider);
      if (!key || this.disabled.has(provider)) continue;
      let prices: typeof PRICES;
      try { prices = provider === 'claude' ? claudePrices(ask.model, bound.tokens) : openaiRates(); }
      catch (e) { if (e instanceof AiUnavailable) continue; throw e; }
      // The OpenAI bridge carries text only. Going on without the picture would drop evidence.
      if (provider === 'openai' && bound.images) { reasons.push('Only Claude can read the pictures in this request'); continue; }
      const body = provider === 'openai' ? toResponses(ask, process.env.OPENAI_TEXT_MODEL!) : {
        ...ask, stream: false,
        // No provider-side model fallback: an unpriced model could exceed the reservation.
      };
      const searches = (ask.tools ?? []).reduce((n, t) => n + (String(t.type).startsWith('web_search_') ? Number(t.max_uses ?? 1) : 0), 0);
      // Claude's dearest input is a one-hour cache write, 2x input: the rate it is charged at below.
      const inputRate = provider === 'claude' ? prices.input * 2 : Math.max(prices.input, prices.cacheWrite);
      const outputRate = prices.output;
      // Tool results can add a full context window per search.
      const reserveFor = (tokens: number) => Math.ceil(((tokens + 8192 + searches * 200_000) * inputRate / 1e6 + ask.max_tokens * outputRate / 1e6 + searches * prices.webSearch) * 1e6) / 1e6;
      for (let attempt = 0; ; attempt++) {
        const room = this.capUsd - this.heldUsd;
        // UTF-8 bytes bound text tokens (about four times the real count), and pictures have a fixed ceiling.
        const byteBound = provider === 'claude' ? bound.tokens : Buffer.byteLength(JSON.stringify(body));
        let reserveUsd = reserveFor(byteBound);
        // Ask the provider for its own count, which is free, before stopping a run that has room for the real cost.
        if (reserveUsd > room && reserveFor(0) <= room) reserveUsd = reserveFor(Math.min(byteBound, await this.countTokens(provider, key, body, betas)));
        if (reserveUsd > room) { reasons.push(`Run budget cannot cover another ${provider} request ($${reserveUsd.toFixed(2)} needed, $${room.toFixed(2)} left)`); break; }
        let settle: (actual: number) => Promise<void>;
        try { settle = await this.ledger.reserve(provider, reserveUsd, this.patience.deadlineMs); }
        catch (e) { if (e instanceof AiUnavailable) { reasons.push(`${provider}: ${e.message}`); break; } throw e; }
        // Count unresolved requests against the run as well as the shared provider ledger.
        this.heldUsd += reserveUsd;
        let res: Response;
        try {
          res = await this.fetcher(provider === 'claude' ? 'https://api.anthropic.com/v1/messages' : 'https://api.openai.com/v1/responses', {
            method: 'POST', signal: AbortSignal.timeout(this.patience.deadlineMs),
            headers: authHeaders(provider, key, betas),
            body: JSON.stringify(body),
          });
        } catch (e) {
          // The provider may have processed a timed-out request. Keep its reservation.
          reasons.push(`${provider} ${e instanceof Error && e.name === 'TimeoutError' ? `gave no answer in ${this.patience.deadlineMs / 1000} s` : 'connection failed'}`);
          if (await this.again(attempt)) continue;
          this.disabled.add(provider); break;
        }
        if (!res.ok) {
          // An error without a completed response is not a billable completion.
          // 5xx/timeout outcomes are uncertain, so retain those reservations.
          if (res.status < 500 && res.status !== 408) { await settle(0); this.heldUsd -= reserveUsd; }
          const errorBody = await res.text();
          const creditError = res.status === 400 && /credit balance|insufficient.quota|billing/i.test(errorBody);
          if (!mayFallback(res.status) && !creditError) throw new AiRejected(provider, res.status, refusalReason(errorBody));
          reasons.push(`${provider} unavailable (${res.status})`);
          if ((res.status >= 500 || res.status === 408 || res.status === 429) && !creditError && await this.again(attempt)) continue;
          this.disabled.add(provider); break;
        }
        const raw = await res.json();
        // Read usage BEFORE parsing content. Invalid/truncated replies still cost money.
        const usage = raw.usage;
        if (!usage || !Number.isFinite(usage.input_tokens) || !Number.isFinite(usage.output_tokens)) throw new Error('Missing API usage; reservation retained');
        const billedUsage = provider === 'openai' ? { ...usage, server_tool_use: { web_search_requests: (raw.output ?? []).filter((o: { type: string }) => o.type === 'web_search_call').length } } : usage;
        // Claude is charged at list price from the reported usage: no long-context premium on
        // Opus or Sonnet, a higher Haiku price for long prompts, and cache writes at the
        // one-hour rate (2x input) in case they were. OpenAI keeps the conservative rates.
        const listed = claudePrices(ask.model, (usage.input_tokens ?? 0) + (usage.cache_creation_input_tokens ?? 0) + (usage.cache_read_input_tokens ?? 0));
        const actual = provider === 'claude'
          ? Math.min(reserveUsd, usageCostUsd(usage, { ...listed, cacheWrite: listed.input * 2 }))
          : usageCostUsd(billedUsage, { ...prices, input: inputRate, output: outputRate, cacheWrite: inputRate, cacheRead: inputRate });
        await settle(actual); this.heldUsd -= reserveUsd - actual;
        if (provider === 'claude' && raw.stop_reason === 'max_tokens') throw new Error('AI response was truncated');
        this.lastProvider = provider; this.lastModel = raw.model;
        return provider === 'openai' ? fromResponses(raw) : raw as Reply;
      }
    }
    throw new AiUnavailable(reasons.join('; ') || 'No provider has budget');
  }
}

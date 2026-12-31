// Page fetches by the two OpenAI bots that put Tigertest in ChatGPT answers,
// for the card on the /admin Growth tab. When ChatGPT visits fall, this tells
// "they stopped crawling us" from "they stopped linking to us". GPTBot (model
// training) is left out: it has no part in ChatGPT's links, and every counted
// fetch costs a function call and a status check.
//
// No imports: middleware.ts uses this too. The user agent is taken at its
// word, so someone posing as one of these bots is counted.

export const OPENAI_BOTS = ["search", "user"] as const;
export type OpenAiBot = (typeof OPENAI_BOTS)[number];

export const OPENAI_BOT_LABELS: Record<OpenAiBot, string> = {
  search: "OAI-SearchBot",
  user: "ChatGPT-User",
};

export function openAiBot(ua: string | null | undefined): OpenAiBot | null {
  if (!ua) return null;
  if (/OAI-SearchBot/i.test(ua)) return "search";
  if (/ChatGPT-User/i.test(ua)) return "user";
  return null;
}

export const OPENAI_BOT_BEACON = "/api/analytics/openai-bot";

/** A path on this site, without its query. Null for anything that could point elsewhere. */
export function botPagePath(value: unknown): string | null {
  return typeof value === "string" && /^\/(?![/\\])[^\s\\?#]{0,300}$/.test(value) && !value.startsWith("/api/") ? value : null;
}

// Crawls come in bursts and Firestore slows down on many writes a second to
// one document, so each count goes to one of these at random.
const SHARDS = 10;
export const openAiBotShards = (): string[] => Array.from({ length: SHARDS }, (_, i) => `analytics/openaiBots_${i}`);

export interface OpenAiBotDay {
  search: number;
  user: number;
  searchErrors: number;
  userErrors: number;
}
export interface OpenAiBotError {
  path: string;
  status: number;
  bot: OpenAiBot;
  at: string;
}
export interface OpenAiBotReport {
  daily: Record<string, OpenAiBotDay>;
  /** Newest first, at most one per shard. */
  recentErrors: OpenAiBotError[];
}

const FIELDS = ["search", "user", "searchErrors", "userErrors"] as const;

export function mergeOpenAiBotShards(docs: (Record<string, unknown> | undefined)[]): OpenAiBotReport {
  const daily: Record<string, OpenAiBotDay> = {};
  const recentErrors: OpenAiBotError[] = [];
  for (const doc of docs) {
    for (const [day, counts] of Object.entries((doc?.daily ?? {}) as Record<string, Partial<OpenAiBotDay>>)) {
      const row = (daily[day] ??= { search: 0, user: 0, searchErrors: 0, userErrors: 0 });
      for (const f of FIELDS) row[f] += counts[f] ?? 0;
    }
    if (doc?.lastError) recentErrors.push(doc.lastError as OpenAiBotError);
  }
  recentErrors.sort((a, b) => b.at.localeCompare(a.at));
  return { daily, recentErrors };
}

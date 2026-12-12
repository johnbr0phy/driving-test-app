// What is moving on the /admin Home page: the exams, countries and visitor
// sources whose numbers changed most this week against last week. Pure, so it
// is tested without Firestore (tests/home-movers.test.cjs). Input is the
// Today payload (lib/server/opportunities.ts); a cached payload can miss
// fields, so every list is optional.

export type MoverKind = "exam" | "country" | "source";

export interface Mover {
  id: string;
  kind: MoverKind;
  label: string;
  /** What was counted: practice answers for exams and countries, first visits for sources. */
  metric: "answers" | "visits";
  cur: number;
  prev: number;
  /** cur minus prev. */
  diff: number;
  /** Percent change, or null when last week was 0 (shown as "new"). */
  pct: number | null;
}

export interface MoversInput {
  exams?: { id: string; label: string; answers7d: number; answersPrev7d: number }[] | null;
  countries?: { id: string; label: string; answers7d: number; answersPrev7d: number }[] | null;
  sources?: { id: string; label: string; visits7d: number; visitsPrev7d: number | null }[] | null;
}

/** Below these weekly counts a change is noise, so it is left out. */
export const MIN_ANSWERS = 50;
export const MIN_VISITS = 20;

function mover(kind: MoverKind, metric: Mover["metric"], id: string, label: string, cur: number, prev: number): Mover {
  const diff = cur - prev;
  return { id: `${kind}:${id}`, kind, label, metric, cur, prev, diff, pct: prev > 0 ? Math.round((diff / prev) * 100) : null };
}

/** Rising and falling lists, biggest change in raw numbers first. */
export function homeMovers(input: MoversInput): { rising: Mover[]; falling: Mover[] } {
  const all: Mover[] = [];
  for (const e of input.exams ?? []) {
    const cur = e.answers7d ?? 0;
    const prev = e.answersPrev7d ?? 0;
    if (Math.max(cur, prev) >= MIN_ANSWERS && cur !== prev) all.push(mover("exam", "answers", e.id, e.label, cur, prev));
  }
  for (const c of input.countries ?? []) {
    const cur = c.answers7d ?? 0;
    const prev = c.answersPrev7d ?? 0;
    if (Math.max(cur, prev) >= MIN_ANSWERS && cur !== prev) all.push(mover("country", "answers", String(c.id), c.label, cur, prev));
  }
  for (const s of input.sources ?? []) {
    if (s.visitsPrev7d === null || s.visitsPrev7d === undefined) continue;
    const cur = s.visits7d ?? 0;
    const prev = s.visitsPrev7d;
    if (Math.max(cur, prev) >= MIN_VISITS && cur !== prev) all.push(mover("source", "visits", s.id, s.label, cur, prev));
  }
  const byMagnitude = (a: Mover, b: Mover) => Math.abs(b.diff) - Math.abs(a.diff) || a.label.localeCompare(b.label);
  return {
    rising: all.filter((m) => m.diff > 0).sort(byMagnitude),
    falling: all.filter((m) => m.diff < 0).sort(byMagnitude),
  };
}

/** One line for a mover, e.g. "UK Theory Test: 6,000 answers, up 20% from 5,000". */
export function moverLine(m: Mover): string {
  const n = (x: number) => x.toLocaleString("en-US");
  const what = m.metric === "answers" ? "answers" : "visitors";
  const kind = m.kind === "source" ? " (visitor source)" : m.kind === "country" ? " (country)" : "";
  const change = m.pct === null ? "new this week" : `${m.diff > 0 ? "up" : "down"} ${Math.abs(m.pct)}% from ${n(m.prev)}`;
  return `${m.label}${kind}: ${n(m.cur)} ${what}, ${change}`;
}

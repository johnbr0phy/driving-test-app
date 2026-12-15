import { FieldPath, FieldValue, type Firestore } from 'firebase-admin/firestore';
import { getInternalUids } from '@/lib/server/internalUsers';
import { isBotUserAgent } from '@/lib/botUserAgent';

// Weekly Active Learners (WAL).
//
// A learner is active in a 7-day window when they have at least one qualifying
// day in that window. From GUEST_TRACKING_SINCE, a qualifying day is a UTC day
// on which an answer batch was accepted: the account uid when the learner is
// signed in, or the browser id when they are logged out. The browser id is the
// same first-party id enrollments use (localStorage tigertest-enrolled). There
// is no Firebase anonymous auth user.
//
// Before that date the app did not store a per-guest id. Signed-in history
// comes from users/{uid}.activeDates (the day a signed-in account saved
// progress). The job does not read Auth last sign-in time.
//
// A browser id linked to an account (written on signup, and again on a
// signed-in answer) counts as that account, so the person counts once.
//
// Each guest answer-day also stores the request's user agent and country
// (guestMeta). The rebuild re-checks that user agent against the current bot
// rules, so a guest flagged later drops out. Guests recorded before guestMeta
// existed (GUEST_META_SINCE) cannot be re-checked and are counted as
// unverified on the card.
//
// /admin reads analytics/weeklyActiveLearners only. A rebuild scans users
// only when its reporting window includes days before guest tracking.

const DAY_MS = 86_400_000;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Same shape as the enrollments browser id. */
export const BROWSER_ID_RE = /^[A-Za-z0-9-]{8,64}$/;

export const WAL_WEEKS = 8;
export const WAL_WINDOW_DAYS = 7;

/** First UTC day a logged-out answer stores a browser id. */
export const GUEST_TRACKING_SINCE = '2026-10-21';

/** First UTC day every guest answer-day carries a user agent (bot filter live on the answer route since Nov 3). */
export const GUEST_META_SINCE = '2026-11-04';

const UA_MAX = 400;

export const LEARNER_DAYS_COLLECTION = 'learnerDays';
export const LEARNER_LINKS_COLLECTION = 'learnerLinks';
export const WAL_DOC_PATH = 'analytics/weeklyActiveLearners';

export interface WalCounts {
  total: number;
  signedIn: number;
  guests: number;
}

export interface WalWeek extends WalCounts {
  startDate: string;
  endDate: string;
  /** The window includes a day before guest browser ids were stored. */
  guestsIncomplete: boolean;
  /** Guests in `guests` with no stored user agent in this window (recorded before GUEST_META_SINCE). */
  unverifiedGuests?: number;
  /** Guests dropped because their stored user agent reads as a bot. */
  botGuests?: number;
}

export interface GuestMeta {
  ua?: string;
  c?: string;
}

export interface WalRollup {
  updatedAt: string;
  asOfDate: string;
  guestTrackingSince: string;
  current: WalCounts;
  previous: WalCounts;
  /** current.total - previous.total */
  change: number;
  weeks: WalWeek[];
  guestMetaSince?: string;
  /** Current week's guests by ISO country ('??' when unknown), largest first. */
  guestCountries?: { country: string; guests: number }[];
}

export interface WalSource {
  asOfMs: number;
  /** Non-internal uid -> activeDates. Days on or after guest tracking are ignored. */
  activeDatesByUser: ReadonlyMap<string, readonly string[]>;
  /** UTC day -> ids recorded when an answer batch was accepted. */
  answerDays: ReadonlyMap<
    string,
    { users: readonly string[]; guests: readonly string[]; guestMeta?: ReadonlyMap<string, GuestMeta> }
  >;
  /** browser id -> uid. Written when a guest creates an account or answers while signed in. */
  links: ReadonlyMap<string, string>;
  internalUids: ReadonlySet<string>;
}

export function utcDayKey(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

export function shiftDay(key: string, days: number): string {
  return utcDayKey(Date.parse(`${key}T00:00:00.000Z`) + days * DAY_MS);
}

/** Eight non-overlapping 7-day windows ending on asOfDate. Oldest first. */
export function walWindowBounds(asOfDate: string): { startDate: string; endDate: string }[] {
  const weeks = [];
  for (let i = WAL_WEEKS - 1; i >= 0; i--) {
    const endDate = shiftDay(asOfDate, -WAL_WINDOW_DAYS * i);
    const startDate = shiftDay(endDate, -(WAL_WINDOW_DAYS - 1));
    weeks.push({ startDate, endDate });
  }
  return weeks;
}

function eachDay(start: string, end: string): string[] {
  const out: string[] = [];
  for (let day = start; day <= end; day = shiftDay(day, 1)) out.push(day);
  return out;
}

function activeUsersByDay(source: WalSource): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  for (const [uid, dates] of source.activeDatesByUser) {
    if (source.internalUids.has(uid)) continue;
    for (const day of dates) {
      if (!DATE_RE.test(day) || day >= GUEST_TRACKING_SINCE) continue;
      let set = map.get(day);
      if (!set) map.set(day, (set = new Set()));
      set.add(uid);
    }
  }
  return map;
}

export function buildWalRollup(source: WalSource): WalRollup {
  const asOfDate = utcDayKey(source.asOfMs);
  const history = activeUsersByDay(source);
  let currentGuestCountry = new Map<string, string>();
  const weeks: WalWeek[] = walWindowBounds(asOfDate).map(({ startDate, endDate }) => {
    const signedIn = new Set<string>();
    const guestIds = new Set<string>();
    // Every user agent and country seen for a guest in this window.
    const guestUas = new Map<string, string[]>();
    const guestCountry = new Map<string, string>();
    for (const day of eachDay(startDate, endDate)) {
      if (day < GUEST_TRACKING_SINCE) {
        const ids = history.get(day);
        if (ids) for (const uid of ids) signedIn.add(uid);
        continue;
      }
      const rec = source.answerDays.get(day);
      if (!rec) continue;
      for (const uid of rec.users) {
        if (!source.internalUids.has(uid)) signedIn.add(uid);
      }
      for (const gid of rec.guests) {
        if (!BROWSER_ID_RE.test(gid)) continue;
        guestIds.add(gid);
        const meta = rec.guestMeta?.get(gid);
        if (meta?.ua) {
          const list = guestUas.get(gid) ?? [];
          list.push(meta.ua);
          guestUas.set(gid, list);
        }
        if (meta?.c && !guestCountry.has(gid)) guestCountry.set(gid, meta.c);
      }
    }
    const guests = new Set<string>();
    let unverified = 0;
    let bots = 0;
    for (const gid of guestIds) {
      const uid = source.links.get(gid);
      if (uid) {
        if (!source.internalUids.has(uid)) signedIn.add(uid);
        continue;
      }
      const uas = guestUas.get(gid);
      if (uas && uas.some((ua) => isBotUserAgent(ua, source.asOfMs))) {
        bots++;
        continue;
      }
      if (!uas) unverified++;
      guests.add(gid);
    }
    currentGuestCountry = new Map([...guestCountry].filter(([gid]) => guests.has(gid)));
    for (const gid of guests) if (!currentGuestCountry.has(gid)) currentGuestCountry.set(gid, '??');
    return {
      startDate,
      endDate,
      signedIn: signedIn.size,
      guests: guests.size,
      total: signedIn.size + guests.size,
      guestsIncomplete: startDate < GUEST_TRACKING_SINCE,
      unverifiedGuests: unverified,
      botGuests: bots,
    };
  });
  const current = weeks[weeks.length - 1];
  const previous = weeks[weeks.length - 2];
  const byCountry = new Map<string, number>();
  for (const c of currentGuestCountry.values()) byCountry.set(c, (byCountry.get(c) ?? 0) + 1);
  const guestCountries = [...byCountry]
    .map(([country, guests]) => ({ country, guests }))
    .sort((a, b) => b.guests - a.guests || a.country.localeCompare(b.country));
  return {
    updatedAt: new Date(source.asOfMs).toISOString(),
    asOfDate,
    guestTrackingSince: GUEST_TRACKING_SINCE,
    guestMetaSince: GUEST_META_SINCE,
    current: { total: current.total, signedIn: current.signedIn, guests: current.guests },
    previous: { total: previous.total, signedIn: previous.signedIn, guests: previous.guests },
    change: current.total - previous.total,
    weeks,
    guestCountries,
  };
}

export function isWalRollup(data: unknown): data is WalRollup {
  if (!data || typeof data !== 'object') return false;
  const d = data as Partial<WalRollup>;
  return (
    typeof d.asOfDate === 'string' &&
    typeof d.updatedAt === 'string' &&
    typeof d.guestTrackingSince === 'string' &&
    typeof d.change === 'number' &&
    countsOk(d.current) &&
    countsOk(d.previous) &&
    Array.isArray(d.weeks) &&
    d.weeks.length === WAL_WEEKS &&
    d.weeks.every(weekOk)
  );
}

function countsOk(c: WalCounts | undefined): c is WalCounts {
  return !!c && typeof c.total === 'number' && typeof c.signedIn === 'number' && typeof c.guests === 'number';
}

function weekOk(w: WalWeek): boolean {
  return (
    countsOk(w) &&
    typeof w.startDate === 'string' &&
    typeof w.endDate === 'string' &&
    typeof w.guestsIncomplete === 'boolean'
  );
}

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === 'string');
}

/**
 * Record one learner for today's answer. Signed-in: store the uid, and link
 * the browser id to that uid when the client sent one. Logged out: store the
 * browser id. arrayUnion makes a repeat answer the same day a no-op.
 * Returns false when there is no usable id.
 */
export async function recordAnswerActivity(
  db: Firestore,
  input: { uid: string | null; browserId: string | null; userAgent?: string | null; country?: string | null; now?: Date },
): Promise<boolean> {
  const browserId = input.browserId && BROWSER_ID_RE.test(input.browserId) ? input.browserId : null;
  const uid = input.uid;
  if (!uid && !browserId) return false;
  const day = utcDayKey((input.now ?? new Date()).getTime());
  const dayRef = db.collection(LEARNER_DAYS_COLLECTION).doc(day);
  const batch = db.batch();
  if (uid) {
    batch.set(dayRef, { users: FieldValue.arrayUnion(uid) }, { merge: true });
    if (browserId) {
      batch.set(db.collection(LEARNER_LINKS_COLLECTION).doc(browserId), { uid }, { merge: true });
    }
  } else {
    const meta: GuestMeta = {};
    if (input.userAgent) meta.ua = input.userAgent.slice(0, UA_MAX);
    if (input.country && /^[A-Z]{2}$/.test(input.country)) meta.c = input.country;
    batch.set(
      dayRef,
      { guests: FieldValue.arrayUnion(browserId), guestMeta: { [browserId!]: meta } },
      { merge: true },
    );
  }
  await batch.commit();
  return true;
}

/** Link a guest browser to the account that just signed in. */
export function learnerLinkRef(db: Firestore, browserId: string) {
  return db.collection(LEARNER_LINKS_COLLECTION).doc(browserId);
}

function guestMetaMap(value: unknown): Map<string, GuestMeta> {
  const map = new Map<string, GuestMeta>();
  if (!value || typeof value !== 'object') return map;
  for (const [id, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!raw || typeof raw !== 'object') continue;
    const r = raw as Record<string, unknown>;
    map.set(id, {
      ua: typeof r.ua === 'string' ? r.ua : undefined,
      c: typeof r.c === 'string' ? r.c : undefined,
    });
  }
  return map;
}

const PAGE = 500;

/**
 * Rebuild from answer days and guest links. Only historical windows need
 * signed-in activeDates. The rollup contains no learner ids.
 */
export async function rebuildWeeklyActiveLearners(db: Firestore, now = new Date()): Promise<WalRollup> {
  const internalUids = await getInternalUids();
  const asOfDate = utcDayKey(now.getTime());
  const earliest = shiftDay(asOfDate, -(WAL_WEEKS * WAL_WINDOW_DAYS - 1));

  const activeDatesByUser = new Map<string, string[]>();
  if (earliest < GUEST_TRACKING_SINCE) {
    let cursor: string | null = null;
    for (;;) {
      let query = db.collection('users').select('activeDates').orderBy(FieldPath.documentId()).limit(PAGE);
      if (cursor) query = query.startAfter(cursor);
      const page = await query.get();
      for (const doc of page.docs) {
        if (internalUids.has(doc.id)) continue;
        const dates = stringList(doc.get('activeDates')).filter(
          (d) => DATE_RE.test(d) && d >= earliest && d < GUEST_TRACKING_SINCE,
        );
        if (dates.length > 0) activeDatesByUser.set(doc.id, dates);
      }
      if (page.size < PAGE) break;
      cursor = page.docs[page.docs.length - 1]!.id;
    }
  }

  const answerDays = new Map<string, { users: string[]; guests: string[]; guestMeta: Map<string, GuestMeta> }>();
  const refs = [];
  for (let day = earliest; day <= asOfDate; day = shiftDay(day, 1)) {
    if (day < GUEST_TRACKING_SINCE) continue;
    refs.push(db.collection(LEARNER_DAYS_COLLECTION).doc(day));
  }
  for (let i = 0; i < refs.length; i += 30) {
    const snaps = await db.getAll(...refs.slice(i, i + 30));
    for (const snap of snaps) {
      if (!snap.exists) continue;
      const data = snap.data() ?? {};
      answerDays.set(snap.id, {
        users: stringList(data.users),
        guests: stringList(data.guests),
        guestMeta: guestMetaMap(data.guestMeta),
      });
    }
  }

  const links = new Map<string, string>();
  let cursor: string | null = null;
  for (;;) {
    let query = db.collection(LEARNER_LINKS_COLLECTION).select('uid').orderBy(FieldPath.documentId()).limit(PAGE);
    if (cursor) query = query.startAfter(cursor);
    const page = await query.get();
    for (const doc of page.docs) {
      const uid = doc.get('uid');
      if (typeof uid === 'string') links.set(doc.id, uid);
    }
    if (page.size < PAGE) break;
    cursor = page.docs[page.docs.length - 1]!.id;
  }

  const rollup = buildWalRollup({
    asOfMs: now.getTime(),
    activeDatesByUser,
    answerDays,
    links,
    internalUids,
  });
  await db.doc(WAL_DOC_PATH).set(rollup);
  return rollup;
}

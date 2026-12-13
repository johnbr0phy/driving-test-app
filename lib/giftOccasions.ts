// Gift occasions (Dec 2026): what a Premium gift can be for, and when each
// market's gift-giving season is. Used by the /gift page (which occasion to
// suggest and which day to preset), the gift emails (the greeting) and the
// seasonal campaign (/api/cron/gift-occasions: who hears about gifts, when).
//
// Dated occasions move each year for the lunar and Islamic calendars. Add
// next year's dates every autumn; a market with no date ahead simply gets no
// campaign and no preset. Moon-sighted dates (Eid, Hari Raya) are the
// expected day; a day either side changes nothing here.
//
// Sources, checked Dec 5 2026: Lunar New Year 2027 is Feb 6; Eid al-Fitr 2027
// is expected Mar 9 (The National, Mar 9 to 11 on sighting); Diwali 2027
// (Lakshmi Puja) is Oct 29 (Drik Panchang).

import type { Region } from "@/lib/region";

export interface GiftOccasion {
  id: string;
  /** "The holidays", "Diwali" */
  name: string;
  /** "for the holidays", "for your birthday" */
  forLabel: string;
  /** "Happy holidays" */
  greeting: string | null;
  /** Markets whose gift season this is. Empty: offered everywhere, no campaign. */
  markets: Region[];
  /** Fixed month and day, every year. */
  yearly?: { month: number; day: number };
  /** Moving dates, YYYY-MM-DD. */
  dates?: string[];
  /** Days before the day that its campaign opens, when not CAMPAIGN_OPENS_DAYS. */
  opensDays?: number;
}

const ALL: Region[] = [
  "US", "CA", "UK", "IE", "AU", "NZ", "IN", "PH", "MY", "SG", "HK", "AE", "ZA", "NG", "KE", "PK", "SA",
  "ES", "PT", "RO", "SE", "GR", "DK", "NO", "HU", "BE", "FI", "MT", "DE", "IT", "FR", "CH", "PL", "NL", "AT",
];
/** December is not the main gift season here (decided Dec 5 2026). */
const NOT_CHRISTMAS: Region[] = ["IN", "MY", "AE", "SA", "PK", "ES"];

export const GIFT_OCCASIONS: GiftOccasion[] = [
  {
    // Worded as "the holidays", not Christmas, in every market (John, Dec 6
    // 2026): not everyone who gives a December gift celebrates Christmas.
    // The id, dates, tiger and campaign key stay "christmas".
    // Opens Dec 8, not Dec 11 (John, Dec 7 2026): it is by far the largest
    // audience, and the extra days let the daily cap reach everyone by Dec 21.
    id: "christmas", name: "The holidays", forLabel: "for the holidays", greeting: "Happy holidays",
    markets: ALL.filter((r) => !NOT_CHRISTMAS.includes(r)), yearly: { month: 12, day: 25 }, opensDays: 17,
  },
  {
    // Spain gives the main presents on Three Kings' Day.
    id: "reyes", name: "Three Kings' Day", forLabel: "for Three Kings' Day", greeting: "Happy Three Kings' Day",
    markets: ["ES"], yearly: { month: 1, day: 6 },
  },
  {
    id: "lunar-new-year", name: "Lunar New Year", forLabel: "for Lunar New Year", greeting: "Happy Lunar New Year",
    markets: ["SG", "HK", "MY"], dates: ["2027-02-06"],
  },
  {
    id: "eid", name: "Eid al-Fitr", forLabel: "for Eid", greeting: "Eid Mubarak",
    markets: ["AE", "SA", "PK"], dates: ["2027-03-09"],
  },
  {
    id: "hari-raya", name: "Hari Raya Aidilfitri", forLabel: "for Hari Raya", greeting: "Selamat Hari Raya",
    markets: ["MY"], dates: ["2027-03-09"],
  },
  {
    id: "diwali", name: "Diwali", forLabel: "for Diwali", greeting: "Happy Diwali",
    markets: ["IN"], dates: ["2027-10-29"],
  },
  // Any time of year, anywhere: offered on the form, never a campaign.
  { id: "birthday", name: "A birthday", forLabel: "for your birthday", greeting: "Happy birthday", markets: [] },
  { id: "graduation", name: "Graduation", forLabel: "for graduating", greeting: "Congratulations", markets: [] },
  { id: "good-luck", name: "Good luck on a test", forLabel: "for your test", greeting: "Good luck", markets: [] },
];

export function giftOccasion(id: unknown): GiftOccasion | null {
  return typeof id === "string" ? GIFT_OCCASIONS.find((o) => o.id === id) ?? null : null;
}

const day = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** The occasion's next date on or after `today` (YYYY-MM-DD), or null. */
export function nextOccasionDate(o: GiftOccasion, today: string): string | null {
  if (o.yearly) {
    const y = Number(today.slice(0, 4));
    const thisYear = day(y, o.yearly.month, o.yearly.day);
    return thisYear >= today ? thisYear : day(y + 1, o.yearly.month, o.yearly.day);
  }
  return o.dates?.filter((d) => d >= today).sort()[0] ?? null;
}

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

/** The market's next dated occasion within `withinDays`, for the /gift preset. */
export function upcomingOccasion(region: Region | null, today: string, withinDays = 45): { occasion: GiftOccasion; date: string } | null {
  if (!region) return null;
  let best: { occasion: GiftOccasion; date: string } | null = null;
  for (const o of GIFT_OCCASIONS) {
    if (!o.markets.includes(region)) continue;
    const date = nextOccasionDate(o, today);
    if (!date || daysBetween(today, date) > withinDays) continue;
    if (!best || date < best.date) best = { occasion: o, date };
  }
  return best;
}

/** The campaign emails a market from this many days before the day (an occasion's `opensDays` wins)... */
export const CAMPAIGN_OPENS_DAYS = 14;
/** ...until this many days before, so a gift can still be set up for the day. */
export const CAMPAIGN_CLOSES_DAYS = 4;

/** Occasions whose campaign window is open today, with the day they fall on. */
export function openCampaigns(today: string): { occasion: GiftOccasion; date: string }[] {
  const out: { occasion: GiftOccasion; date: string }[] = [];
  for (const o of GIFT_OCCASIONS) {
    if (!o.markets.length) continue;
    const date = nextOccasionDate(o, today);
    if (!date) continue;
    const left = daysBetween(today, date);
    if (left <= (o.opensDays ?? CAMPAIGN_OPENS_DAYS) && left >= CAMPAIGN_CLOSES_DAYS) out.push({ occasion: o, date });
  }
  return out;
}

/** The once-only key a campaign writes to users/{uid}.emailsSent. */
export function giftCampaignKey(occasionId: string, date: string): string {
  return `giftOccasion_${occasionId}_${date.slice(0, 4)}`;
}

/**
 * The occasion's tiger (Dec 2026 art): public/tigers/gift/<id>.webp on the
 * site, public/email/gift/<id>.png (240px, PNG for mail clients) in email.
 * No occasion, or one without art, gets the general gift tiger.
 */
export function giftTigerId(id: unknown): string {
  return giftOccasion(id)?.id ?? "general";
}

export const giftTigerSrc = (id: unknown) => `/tigers/gift/${giftTigerId(id)}.webp`;
export const giftTigerEmailPath = (id: unknown) => `/email/gift/${giftTigerId(id)}.png`;

/**
 * How an occasion is worded in the season email and the /gift headline: the
 * December holidays read "this holiday season" with no date and a "HOLIDAY
 * GIFTS" label; every other occasion uses its own name.
 */
export function occasionWording(o: GiftOccasion): { name: string; forLabel: string; greeting: string | null; holidays: boolean } {
  if (o.id === "christmas") {
    return { name: "Holiday", forLabel: "this holiday season", greeting: "Happy holidays", holidays: true };
  }
  return { name: o.name, forLabel: o.forLabel, greeting: o.greeting, holidays: false };
}

/** Days before a market's gift day that the homepage tiger links to /gift. */
export const HOME_SEASON_DAYS = 30;

/**
 * The homepage tiger in a gift season (components/home/SearchHome.tsx): from
 * HOME_SEASON_DAYS before a market's dated occasion through the day, that
 * occasion's tiger, linking to /gift with it picked. Null out of season: the
 * usual tiger, no link (John, Dec 6 2026). `today` is a UTC YYYY-MM-DD, so
 * the server render and the browser agree.
 */
export function homeSeasonTiger(region: Region | null, today: string): { src: string; href: string; occasion: string } | null {
  const next = upcomingOccasion(region, today, HOME_SEASON_DAYS);
  if (!next) return null;
  return { src: giftTigerSrc(next.occasion.id), href: `/gift?occasion=${next.occasion.id}&from=home`, occasion: next.occasion.id };
}

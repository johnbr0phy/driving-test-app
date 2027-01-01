import { NextFetchEvent, NextRequest, NextResponse } from "next/server";
import {
  REGION_COOKIE,
  REGION_COOKIE_MAX_AGE,
  REGION_SOURCE_COOKIE,
  REGIONS,
  isRegion,
  regionFromCountry,
  regionHomePath,
} from "@/lib/region";
import { CRAWLER_UA } from "@/lib/botUserAgent";
import { LANG_COOKIE, isHomeLanguage } from "@/lib/homeLanguages";
import { LANDING_STATE_COOKIE } from "@/lib/landingStateGeo";
import { OPENAI_BOT_BEACON, botPagePath, openAiBot } from "@/lib/openaiBots";
import { SITE_URL } from "@/lib/siteUrl";

const HOME_REGION = new Map(REGIONS.map((r) => [regionHomePath(r.code), r]));

// Country for the homepage and the /tests hub (lib/region.ts). A first visit
// takes the country Vercel reports for the request; after that the cookie
// wins, including a country the visitor picked. A visitor from a country
// with its own page opening "/" is sent to its country page (/uk, /nz, /ph...), each its own indexable page;
// everyone else stays on the US homepage.
//
// Crawlers never get a location: whatever IP they crawl from, they see "/"
// itself, the same page as any visitor with no country, and reach the country
// pages through links, the sitemap and hreflang.
// AI fetchers that act for a person (Claude-User, Perplexity-User) carry no
// "bot" in their user-agent, so they are named.
const CRAWLER = CRAWLER_UA;

// Only national landings of state-based exam families, not the state URLs.
// The registry coverage test keeps the literal Next matcher in sync.
export const STATE_LANDING_PATHS = new Set([
  "/claims-adjuster-practice-test", "/title-insurance-agent-practice-test",
  "/real-estate-broker-practice-test", "/real-estate-practice-test",
  "/life-health-insurance-practice-test", "/property-casualty-insurance-practice-test",
  "/notary-practice-test", "/cna-practice-test", "/es/examen-cna",
  "/security-guard-practice-test", "/cosmetology-practice-test",
  "/esthetician-practice-test", "/barber-practice-test",
  "/nail-technician-practice-test", "/contractor-business-and-law-practice-test",
  "/pesticide-applicator-practice-test",
]);

// Count a page fetch by an OpenAI search bot (lib/openaiBots.ts), after the
// response, so the bot waits for nothing. Live site only: previews and local
// runs share the live Firestore.
function countOpenAiBot(req: NextRequest, event?: NextFetchEvent) {
  const ua = req.headers.get("user-agent");
  const path = botPagePath(req.nextUrl.pathname);
  if (!event || !path || req.method !== "GET" || !openAiBot(ua) || req.nextUrl.origin !== SITE_URL) return;
  event.waitUntil(
    fetch(SITE_URL + OPENAI_BOT_BEACON, {
      method: "POST",
      headers: { "content-type": "application/json", "user-agent": ua! },
      body: JSON.stringify({ path }),
    }).catch(() => {}),
  );
}

export function middleware(req: NextRequest, event?: NextFetchEvent) {
  countOpenAiBot(req, event);
  const crawler = CRAWLER.test(req.headers.get("user-agent") ?? "");
  // Set the hint in the original HTML/RSC response. The same cached static
  // page serves every state; no redirect, dynamic render or geolocation call.
  if (STATE_LANDING_PATHS.has(req.nextUrl.pathname)) {
    const res = NextResponse.next();
    const region = req.headers.get("x-vercel-ip-country-region")?.toUpperCase();
    const state = !crawler && req.headers.get("x-vercel-ip-country") === "US" &&
      region && /^[A-Z]{2}$/.test(region) ? region : "";
    if (!crawler && (req.cookies.get(LANDING_STATE_COOKIE)?.value ?? "") !== state) res.cookies.set(LANDING_STATE_COOKIE, state, {
      path: "/", sameSite: "lax", maxAge: state ? 3600 : 0, secure: req.nextUrl.protocol === "https:",
    });
    return res;
  }
  const saved = req.cookies.get(REGION_COOKIE)?.value;
  let region = isRegion(saved) ? saved : null;
  let source: "geo" | "default" | null = null;
  if (!region) {
    const geo = crawler ? null : regionFromCountry(req.headers.get("x-vercel-ip-country"));
    region = geo ?? "US";
    source = geo ? "geo" : "default";
  }

  // 307: temporary, so neither browsers nor search engines store the hop.
  // Keep the query string (utm_source and the like) through the hop.
  let res: NextResponse;
  if (req.nextUrl.pathname === "/" && region !== "US") {
    const to = req.nextUrl.clone();
    to.pathname = regionHomePath(region);
    res = NextResponse.redirect(to, 307);
  } else {
    // A homepage in the language the person picked (tt-lang, lib/language.ts)
    // when it is not the country's own: app/home-lang/[region]/[lang] under the
    // same URL. Crawlers carry no cookie, so they always get the country's page.
    const home = HOME_REGION.get(req.nextUrl.pathname);
    const lang = req.cookies.get(LANG_COOKIE)?.value;
    if (home && !crawler && isHomeLanguage(lang) && lang !== home.lang) {
      const to = req.nextUrl.clone();
      to.pathname = `/home-lang/${home.code}/${lang}`;
      res = NextResponse.rewrite(to);
    } else {
      res = NextResponse.next();
    }
  }

  if (source && !crawler) {
    const opts = { path: "/", maxAge: REGION_COOKIE_MAX_AGE, sameSite: "lax" as const };
    res.cookies.set(REGION_COOKIE, region, opts);
    res.cookies.set(REGION_SOURCE_COOKIE, source, opts);
  }
  return res;
}

// Every country homepage (regionHomePath) is listed: a matcher must be literal.
export const config = {
  matcher: [
    "/", "/tests",
    "/ca", "/uk", "/ie", "/au", "/nz", "/in", "/ph", "/my", "/sg", "/hk", "/ae", "/za", "/ng", "/ke", "/pk", "/sa",
    "/es", "/pt", "/mx", "/br", "/ro", "/se", "/gr", "/kr", "/jp", "/dk", "/no", "/hu", "/be", "/fi", "/mt", "/de", "/it", "/fr", "/ch", "/pl", "/nl", "/at",
    "/claims-adjuster-practice-test", "/title-insurance-agent-practice-test",
    "/real-estate-broker-practice-test", "/real-estate-practice-test",
    "/life-health-insurance-practice-test", "/property-casualty-insurance-practice-test",
    "/notary-practice-test", "/cna-practice-test", "/es/examen-cna",
    "/security-guard-practice-test", "/cosmetology-practice-test",
    "/esthetician-practice-test", "/barber-practice-test",
    "/nail-technician-practice-test", "/contractor-business-and-law-practice-test",
    "/pesticide-applicator-practice-test",
    // Every other page, for OpenAI's search bots only (countOpenAiBot): the
    // user agent is part of the match, so people's page views never run this.
    {
      source: "/((?!api/|_next/|.*\\.).*)",
      has: [{ type: "header", key: "user-agent", value: ".*(?:OAI-SearchBot|ChatGPT-User).*" }],
    },
  ],
};

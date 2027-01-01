import { allTestsReviewed, practiceReviews } from "./lib/practiceReviewBuild";
import type { NextConfig } from "next";
import { urlLanguageHeaders } from "./lib/urlLanguage";
import { SITE_URL } from "./lib/siteUrl";
import { HELD_FROM_INDEX } from "./lib/indexHold";

// Captured once at build/server-start — used as the Last-Modified header
// on SEO-facing routes so Bingbot, ChatGPT-Bot, etc. see a fresh value
// after each deploy without per-request work.
const BUILD_LAST_MODIFIED = new Date().toUTCString();

// Indexable pages that render per request. Each one gets its canonical as an
// HTTP Link header in headers() below. tests/dynamic-page-canonical.test.cjs
// fails if a new one is missing from this list.
const DYNAMIC_INDEXABLE_PAGES = ["/gift"];

const nextConfig: NextConfig = {
  // Public price copy names both US prices during the 50/50 price test
  // (docs/us-premium-price.md). The mode comes from the server-only
  // US_PREMIUM_PRICE_TEST, so the switch stays one Vercel variable.
  env: { PRACTICE_REVIEWS_2027: practiceReviews(), ALL_TESTS_REVIEWED_2027: allTestsReviewed() ? "1" : "", NEXT_PUBLIC_US_PRICE_SPLIT: process.env.US_PREMIUM_PRICE_TEST === "split" ? "1" : "" },
  // Every merge to main deploys, about 40 a day, and build minutes were most
  // of the Vercel bill (Nov 15 2026). Type checking and linting already run
  // on every PR and push in .github/workflows/checks.yml, so the Vercel build
  // skips them rather than paying for them twice. Run `npm run typecheck` and
  // `npm run lint` locally; CI still blocks a broken PR.
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  // The webpack compile of every page and question bank sits right at the
  // build machine's memory limit: on Nov 4 2026 a one-file change (#700) tipped
  // it into an out-of-memory kill on Vercel. Trade a little build time for a
  // much lower peak. On Nov 15 2026 static page generation (about 2,900 pages)
  // ran out of memory too (#822), with one worker per CPU each loading banks:
  // two workers keep that peak down at the cost of a slower build.
  experimental: {
    webpackMemoryOptimizations: true,
    cpus: 2,
  },
  // The question banks are about 47 MB of JSON, compiled for the server
  // only. In production webpack tracks every nested field of an
  // imported JSON file as its own export (json.exportsDepth = Infinity), which
  // for ~56,000 questions pushed the compile to 7.9 GB, past the 8 GB build
  // machine (Nov 4 2026). Banks are always used whole, so tracking only the
  // top level changes nothing at runtime.
  webpack(config, { isServer, webpack }) {
    if (!isServer) {
      // Fail the build on a transitive client import, including a dynamic
      // import. The shared Basics lesson library is intentionally public.
      const banks = /[\\/]data[\\/](?:[^\\/]*questions[^\\/]*\.json$|v2-study[\\/]|v2[\\/](?!basics[\\/]))/;
      config.plugins.push(new webpack.NormalModuleReplacementPlugin(banks, () => {
        throw new Error("Question banks are server-only. Use fetchQuestionBank in browser code.");
      }));
    }
    config.module = config.module ?? {};
    config.module.parser = config.module.parser ?? {};
    config.module.parser.json = { ...(config.module.parser.json ?? {}), exportsDepth: 1 };
    return config;
  },
  outputFileTracingIncludes: {
    // Only the DMV faces: exam tigers are fetched over HTTP (see the route).
    "/api/og/score-card": ["./public/tiger_face_*.png", "./public/fonts/share/*"],
    "/og/[examId]": ["./public/tigers/*/tiger_face_03.png", "./public/tiger_face_03.png", "./public/fonts/share/*"],
    "/og/connect": ["./public/tiger.png", "./public/tiger_face_03.png"],
    "/og/q/[code]": ["./public/tiger.png", "./public/tiger_face_03.png"],
  },
  // The OG routes read images with a dynamic path under public/, so Next
  // traces the whole folder into each function. Keep out what they never read
  // (landing screenshots, audio, logos and, where unused, tiger sets): with
  // everything traced they passed Vercel's 250 MB function limit (Nov 2026).
  // The score card fetches exam tigers over HTTP instead of carrying every
  // tiger face (about 185 MB), so it bundles none of public/tigers.
  outputFileTracingExcludes: {
    "/og/q/[code]": ["./public/tigers/**", "./public/landing/**", "./public/basics-audio/**", "./public/logos/**"],
    "/og/connect": ["./public/tigers/**", "./public/landing/**", "./public/basics-audio/**", "./public/logos/**"],
    "/og/[examId]": ["./public/tigers/*/tiger_face_0[124-9].png", "./public/landing/**", "./public/basics-audio/**", "./public/logos/**"],
    "/api/og/score-card": ["./public/tigers/**", "./public/landing/**", "./public/basics-audio/**", "./public/logos/**"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimized images inherit max-age=0 from public/ files otherwise, so
    // phones re-fetch the header and dashboard tigers on every page.
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "*.firebasestorage.app",
      },
    ],
  },
  // Serve the Firebase Auth helper from our own domain so the Google
  // sign-in round trip stays same-origin. Browsers that partition
  // third-party storage (notably Chrome on iOS) intermittently drop the
  // cross-origin handoff from firebaseapp.com back to tigertest.io.
  // Pairs with authDomain: "tigertest.io" in lib/firebase.ts.
  async rewrites() {
    return [
      {
        source: "/__/auth/:path*",
        destination:
          "https://driving-test-app-a5c67.firebaseapp.com/__/auth/:path*",
      },
      {
        source: "/__/firebase/:path*",
        destination:
          "https://driving-test-app-a5c67.firebaseapp.com/__/firebase/:path*",
      },
      // IndexNow key file at the host root (/<key>.txt). The key's location
      // sets which URLs it may submit, so a key served under /api/indexnow/
      // could only vouch for URLs under that folder.
      {
        source: "/:key([0-9a-fA-F]{8,128}).txt",
        destination: "/api/indexnow/key",
      },
    ];
  },
  async redirects() {
    // The production alias Vercel gives every project served the whole site,
    // indexable, beside www (Search Console: "Alternate page with proper
    // canonical" and duplicate-canonical reports, Nov 2026). Its pages go to
    // the same path on www; /api stays so nothing posting to it breaks.
    // Preview deployments have other hosts and are untouched.
    const mirrorHost = [{ type: "host" as const, value: "driving-test-app-beryl.vercel.app" }];
    return [
      { source: "/", has: mirrorHost, destination: "https://www.tigertest.io/", permanent: true },
      { source: "/:path((?!api/).*)", has: mirrorHost, destination: "https://www.tigertest.io/:path", permanent: true },
      {
        source: "/states/:slug",
        destination: "/:slug-dmv-practice-test",
        permanent: true,
      },
      // The DMV dashboard lives beside the exam dashboards now, and picks the
      // state itself. Not permanent: old links (emails, Stripe returns,
      // bookmarks) keep working and their query strings carry over.
      { source: "/dashboard", destination: "/dmv/dashboard", permanent: false },
      // The search homepage trial became the homepage (Nov 2026).
      { source: "/home-v2", destination: "/", permanent: true },
      { source: "/onboarding/select-state", destination: "/dmv/dashboard", permanent: false },
      // Connector setup and the quiz maker are one page now; #add-to-claude
      // and #add-to-chatgpt anchors survive the redirect.
      { source: "/connect", destination: "/create", permanent: true },
      {
        source: "/questions",
        destination: "/stats",
        permanent: true,
      },
      // Certification landings moved to keyword URLs; the app keeps the short base.
      // The driving-school program became instructor classes at /teach.
      { source: "/schools", destination: "/teach", permanent: true },
      { source: "/schools/:path*", destination: "/teach", permanent: true },
      // The admin pages became tabs on /admin (Oct 2026).
      { source: "/admin/opportunities", destination: "/admin", permanent: false },
      { source: "/admin/v2", destination: "/admin?tab=growth", permanent: false },
      { source: "/admin/teach", destination: "/admin?tab=teachers", permanent: false },
      { source: "/home-v2/searches", destination: "/admin?tab=searches", permanent: false },
      // Every exam has the same app URLs: /<exam>/dashboard, /<exam>/practice/<n>
      // and /<exam>/test/<n> (bare /<exam> redirects to its dashboard). These map
      // the older shapes: /training?set=n (DMV and v1), /<exam>/train?drill=key
      // (v2; the page swaps the key for its number). Old store-ID test URLs
      // (/cdl/test/101) are mapped by the test page itself.
      { source: "/training", has: [{ type: "query", key: "set", value: "(?<set>\\d+)" }], destination: "/practice/:set", permanent: true },
      { source: "/:exam/training", has: [{ type: "query", key: "set", value: "(?<set>\\d+)" }], destination: "/:exam/practice/:set", permanent: true },
      { source: "/:exam/training", destination: "/:exam/dashboard", permanent: true },
      { source: "/:exam/:state([a-z]{2})/training", has: [{ type: "query", key: "set", value: "(?<set>\\d+)" }], destination: "/:exam/:state/practice/:set", permanent: true },
      { source: "/:exam/:state([a-z]{2})/training", destination: "/:exam/:state/dashboard", permanent: true },
      { source: "/:exam/train", has: [{ type: "query", key: "drill", value: "(?<drill>[A-Za-z0-9_-]+)" }], destination: "/:exam/practice/:drill", permanent: true },
      { source: "/:exam/train", destination: "/:exam/dashboard", permanent: true },
      // These exams moved to the v2 engine (tests 1 and 2); old v1 test ids go to the dashboard.
      { source: "/emt/test/:id(17\\d\\d)/:rest*", destination: "/emt/dashboard", permanent: true },
      { source: "/aws-cloud-practitioner/test/:id(23\\d\\d)/:rest*", destination: "/aws-cloud-practitioner/dashboard", permanent: true },
      { source: "/comptia-a-plus/test/:id(24\\d\\d)/:rest*", destination: "/comptia-a-plus/dashboard", permanent: true },
      { source: "/comptia-security-plus/test/:id(28\\d\\d)/:rest*", destination: "/comptia-security-plus/dashboard", permanent: true },
      // Old or misspelled addresses that crawlers and old links still request (Dec 2026 404 audit).
      // Each sends its visitors and any search credit to the page that replaced it.
      { source: "/questions/emt/treatment-and-transport", destination: "/questions/emt/patient-treatment-and-transport", permanent: true },
      { source: "/epa-608/practice-test", destination: "/epa-608-practice-test", permanent: true },
      { source: "/cisco-ccst-networking-practice-test", destination: "/ccst-networking-practice-test", permanent: true },
      { source: "/free-ibps-rrb-office-assistant-prelims-mock-test", destination: "/ibps-rrb-office-assistant-practice-test", permanent: true },
      { source: "/toefl-reading-practice", destination: "/toefl-reading-practice-test", permanent: true },
      { source: "/citb-managers-and-professionals-hs-e-practice-test", destination: "/citb-managers-and-professionals-practice-test", permanent: true },
      { source: "/es/florida-health-agent-practice-test", destination: "/florida-health-agent-practice-test", permanent: true },
      { source: "/london-taxi-driver-seru-practice-test", destination: "/london-taxi-seru-practice-test", permanent: true },
      { source: "/accupplacer-practice-test", destination: "/accuplacer-practice-test", permanent: true },
      { source: "/commercial-pilot-practice-test", destination: "/commercial-pilot-written-test", permanent: true },
      { source: "/instrument-rating-practice-test", destination: "/instrument-rating-written-test", permanent: true },
      { source: "/jnvst-class-6-mock-test", destination: "/jnvst-class-6-practice-test", permanent: true },
      { source: "/fr/examen-civique", destination: "/fr/examen-civique-test", permanent: true },
      { source: "/atv-safety-practice-test", destination: "/atv-snowmobile-safety-course-practice-test", permanent: true },
    ];
  },
  async headers() {
    const seoPaths = [
      "/",
      "/practice-tests-by-state",
      "/tests",
      "/citizenship-test",
      "/:exam(.+-practice-test)",
      "/es/examenes-practica-por-estado",
      "/vi/thi-thu-dmv-theo-tieu-bang",
      "/ko/juibyeol-dmv-pilgi-siheom",
      "/zh/gezhou-dmv-bishi-lianxi",
      "/vi/:state(.+-thi-thu-dmv)",
      "/ko/:state(.+-dmv-pilgi-siheom)",
      "/zh/:state(.+-dmv-bishi-lianxi)",
      "/:state(.+-dmv-practice-test)",
      "/es/:state(.+-examen-practica-dmv)",
    ];

    return [
      {
        // Tiger art is unhashed, so a day plus a week of background refresh,
        // not immutable.
        source: "/:file(tiger[^/]*\\.(?:png|webp))",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/tigers/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // The Firebase Auth helper (proxied via rewrites above) loads
        // /__/auth/iframe inside an iframe on our own pages, which the
        // global DENY would block. Later rules override earlier ones.
        source: "/__/auth/:path*",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
      {
        // The /admin A/B tests tab shows the paywall previews in an iframe
        // on our own page. Same origin only, so no other site can frame them.
        source: "/admin/preview/:path*",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      // Indexable pages that render per request (cookies, headers or query
      // strings) stream their metadata after </head> to Googlebot, which
      // Next.js does not treat as a limited bot, and Google ignores a
      // canonical outside the head. On Dec 10 2026 Search Console listed
      // /gift?from=footer and /gift?occasion=reyes&from=home as "Duplicate
      // without user-selected canonical". The HTTP Link header gives the
      // canonical in a place Google reads. It matches every query string.
      // See docs/claude/seo.md and tests/dynamic-page-canonical.test.cjs.
      ...DYNAMIC_INDEXABLE_PAGES.map((path) => ({
        source: path,
        headers: [{ key: "Link", value: `<${SITE_URL}${path}>; rel="canonical"` }],
      })),
      // Pages written in another language say so (lib/urlLanguage.ts).
      ...urlLanguageHeaders(),
      ...seoPaths.map((source) => ({
        source,
        headers: [
          {
            key: "Last-Modified",
            value: BUILD_LAST_MODIFIED,
          },
        ],
      })),
      // New pages held from the index until ready (lib/indexHold.ts): noindex
      // as a header, which crawlers can still read because robots.txt does not
      // block the page. Empty by default, so this adds no rule.
      ...HELD_FROM_INDEX.map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
    ];
  },
};

export default nextConfig;

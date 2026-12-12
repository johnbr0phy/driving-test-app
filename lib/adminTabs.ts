// The /admin menu: four pages (Home, Money, Growth, Ops) and their
// sub-sections, plus a link out to the separate review dashboard. Pure, so
// tests load it without React (tests/admin-tabs.test.cjs).
//
// The URL is ?tab=<page>&view=<section>. Links made before Dec 2026 used one
// ?tab= per old tab (today, growth, newtests, ...); resolveAdminTab() sends
// each to the page and section that now holds it, so old bookmarks and the
// redirects in next.config.ts keep working.

/** John's human-review dashboard (behind its own Cloudflare login). Linked, never embedded. */
export const REVIEW_DASHBOARD_URL = "https://tigertest-dash.tigertest-dash.workers.dev/";

export const ADMIN_PAGES = [
  { id: "home", label: "Home" },
  { id: "money", label: "Money" },
  { id: "growth", label: "Growth" },
  { id: "ops", label: "Ops" },
] as const;
export type AdminPageId = (typeof ADMIN_PAGES)[number]["id"];

/** Each page's sections, the first being the one a bare ?tab=<page> opens. Home has none. */
export const ADMIN_VIEWS = {
  home: [],
  money: [
    { id: "conversion", label: "Conversion" },
    { id: "costs", label: "Costs" },
  ],
  growth: [
    { id: "signups", label: "Signups" },
    { id: "overview", label: "Overview" },
    { id: "newtests", label: "New tests" },
    { id: "teachers", label: "Teachers" },
    { id: "searches", label: "Searches" },
  ],
  ops: [
    { id: "users", label: "Users" },
    { id: "questions", label: "Questions" },
    { id: "ab", label: "A/B tests" },
  ],
} as const satisfies Record<AdminPageId, readonly { id: string; label: string }[]>;

export type AdminViewId<P extends AdminPageId = AdminPageId> = (typeof ADMIN_VIEWS)[P][number]["id"];

export interface AdminLocation {
  page: AdminPageId;
  /** null on Home, which has no sections. */
  view: string | null;
}

/** The old ten tabs, each to where it lives now. */
export const OLD_TAB_MAP: Record<string, AdminLocation> = {
  today: { page: "home", view: null },
  conversion: { page: "money", view: "conversion" },
  costs: { page: "money", view: "costs" },
  growth: { page: "growth", view: "signups" },
  newtests: { page: "growth", view: "newtests" },
  teachers: { page: "growth", view: "teachers" },
  searches: { page: "growth", view: "searches" },
  users: { page: "ops", view: "users" },
  questions: { page: "ops", view: "questions" },
  ab: { page: "ops", view: "ab" },
};

const isPage = (v: string | null | undefined): v is AdminPageId => ADMIN_PAGES.some((p) => p.id === v);

export function defaultView(page: AdminPageId): string | null {
  return ADMIN_VIEWS[page][0]?.id ?? null;
}

function viewOf(page: AdminPageId, view: string | null | undefined): string | null {
  const views = ADMIN_VIEWS[page] as readonly { id: string }[];
  return views.some((v) => v.id === view) ? view! : defaultView(page);
}

/**
 * Where ?tab= and ?view= point. A new page id wins (?tab=growth&view=teachers);
 * an old tab id is mapped (?tab=teachers is the same place); anything else is Home.
 * Old ?tab=growth was the signups charts, which is the Growth page's first section.
 */
export function resolveAdminTab(tab: string | null | undefined, view?: string | null): AdminLocation {
  if (isPage(tab)) return { page: tab, view: viewOf(tab, view) };
  const old = tab ? OLD_TAB_MAP[tab] : undefined;
  if (old) return { ...old };
  return { page: "home", view: null };
}

/** The canonical /admin link for a page and section, leaving out the defaults. */
export function adminHref(page: AdminPageId, view?: string | null): string {
  if (page === "home") return "/admin";
  const v = viewOf(page, view);
  return v && v !== defaultView(page) ? `/admin?tab=${page}&view=${v}` : `/admin?tab=${page}`;
}

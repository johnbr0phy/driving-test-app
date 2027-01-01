"use client";

import { Suspense, useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import dynamic from "next/dynamic";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useAdmin } from "@/hooks/useAdmin";
import { useAdminFetch, TabError, TabLoading } from "@/components/admin/AdminTabParts";
import { HomePage } from "@/components/admin/HomePage";
// In the bundle already: Home shows its brief card.
import { OpportunitiesView } from "@/components/admin/OpportunitiesView";
import type { OpportunitiesPayload } from "@/lib/server/opportunities";
import type { TeachAdminPayload } from "@/lib/server/teachAdmin";
import {
  ADMIN_PAGES, ADMIN_VIEWS, REVIEW_DASHBOARD_URL, adminHref, resolveAdminTab,
  type AdminPageId,
} from "@/lib/adminTabs";

// The one admin page: four pages (Home, Money, Growth, Ops) and a link out to
// the review dashboard (lib/adminTabs.ts). Money, Growth and Ops have
// sections picked with small pills; each page and section loads its own API
// the first time it is opened and stays mounted after, so switching back is
// instant. Both are in the URL (?tab=growth&view=teachers) so a link or a
// reload lands on it, and the old one-tab ids (?tab=teachers) still work.
//
// Only Home is in the page's bundle. Everything else, Growth's charts above
// all (they carry the chart library), downloads when first opened, so the
// page shows its first numbers sooner on a phone.
const GrowthTab = dynamic(() => import("@/components/admin/GrowthTab").then((m) => m.GrowthTab), {
  ssr: false,
  loading: () => <TabLoading />,
});
const ConversionTab = dynamic(() => import("@/components/admin/ConversionTab").then((m) => m.ConversionTab), {
  ssr: false,
  loading: () => <TabLoading />,
});
const TeachAdminView = dynamic(() => import("@/components/admin/TeachAdminView").then((m) => m.TeachAdminView), {
  ssr: false,
  loading: () => <TabLoading />,
});
const SearchesView = dynamic(() => import("@/components/admin/SearchesView").then((m) => m.SearchesView), {
  ssr: false,
  loading: () => <TabLoading />,
});
const QuestionsTab = dynamic(() => import("@/components/admin/QuestionsTab").then((m) => m.QuestionsTab), {
  ssr: false,
  loading: () => <TabLoading />,
});
const ABTestsTab = dynamic(() => import("@/components/admin/ABTestsTab").then((m) => m.ABTestsTab), {
  ssr: false,
  loading: () => <TabLoading />,
});
const NewTestsTab = dynamic(() => import("@/components/admin/NewTestsTab").then((m) => m.NewTestsTab), {
  ssr: false,
  loading: () => <TabLoading />,
});
const CostsTab = dynamic(() => import("@/components/admin/CostsTab").then((m) => m.CostsTab), {
  ssr: false,
  loading: () => <TabLoading />,
});
const MoneyPage = dynamic(() => import("@/components/admin/MoneyPage").then((m) => m.MoneyPage), {
  ssr: false,
  loading: () => <TabLoading />,
});
const UsersTab = dynamic(() => import("@/components/admin/UsersTab").then((m) => m.UsersTab), {
  ssr: false,
  loading: () => <TabLoading />,
});

// Countries, exams, paywalls, sources, cohorts and data health: the old Today
// tab's numbers below its brief (lib/server/opportunities), now under Growth.
function GrowthOverview() {
  const { data, error, loading, refreshing, updating, reload } =
    useAdminFetch<OpportunitiesPayload>("/api/admin/opportunities");
  if (loading) return <TabLoading />;
  if (error || !data) return <TabError message={error || "Failed to load"} />;
  return <OpportunitiesView data={data} onRefresh={() => reload(true)} refreshing={refreshing} updating={updating} showBrief={false} />;
}

// The instructor channel, from /api/admin/teach (lib/server/teachAdmin).
function TeachersTab() {
  const { data, error, loading, refreshing, updating, reload } = useAdminFetch<TeachAdminPayload>("/api/admin/teach");
  if (loading) return <TabLoading />;
  if (error || !data) return <TabError message={error || "Failed to load"} />;
  return <TeachAdminView data={data} onRefresh={() => reload(true)} refreshing={refreshing} updating={updating} />;
}

// What each section of each page shows. Every one is lazy: nothing loads
// until its pill is opened.
function SectionBody({ page, view }: { page: AdminPageId; view: string }) {
  switch (`${page}/${view}`) {
    case "money/conversion": return <ConversionTab />;
    case "money/costs": return <CostsTab />;
    case "growth/signups": return <GrowthTab />;
    case "growth/overview": return <GrowthOverview />;
    case "growth/newtests": return <NewTestsTab />;
    case "growth/teachers": return <TeachersTab />;
    case "growth/searches": return <SearchesView />;
    case "ops/users": return <UsersTab />;
    case "ops/questions": return <QuestionsTab />;
    case "ops/ab": return <ABTestsTab />;
    default: return null;
  }
}

// Sections whose table needs the whole screen. Every other one keeps the
// centred column.
const FULL_WIDTH = new Set(["ops/questions"]);

const PILL = "text-xs sm:text-sm font-medium rounded-full px-3 py-1.5 whitespace-nowrap border transition-colors";
const PILL_ON = "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white";
const PILL_OFF = "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:text-gray-900 dark:hover:text-gray-50";

// A page's sections: a row of pills (scrolling sideways on a phone when it
// is wider than the screen), then each opened section, only the chosen one shown.
function Sections({ page, view, onView }: { page: AdminPageId; view: string; onView: (v: string) => void }) {
  const views = ADMIN_VIEWS[page] as readonly { id: string; label: string }[];
  const [opened, setOpened] = useState<Set<string>>(() => new Set([view]));
  useEffect(() => {
    setOpened((s) => (s.has(view) ? s : new Set(s).add(view)));
  }, [view]);
  return (
    <>
      <nav aria-label="Sections" className="flex gap-2 overflow-x-auto [scrollbar-width:none] -mx-4 px-4 pb-1 mb-4">
        {views.map((v) => (
          <button key={v.id} type="button" aria-pressed={v.id === view} onClick={() => onView(v.id)} className={`${PILL} ${v.id === view ? PILL_ON : PILL_OFF}`}>
            {v.label}
          </button>
        ))}
      </nav>
      {views.filter((v) => opened.has(v.id) || v.id === view).map((v) => (
        <div key={v.id} hidden={v.id !== view}>
          <SectionBody page={page} view={v.id} />
        </div>
      ))}
    </>
  );
}

function AdminTabs() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const { page, view } = resolveAdminTab(params.get("tab"), params.get("view"));
  const [opened, setOpened] = useState<Set<AdminPageId>>(() => new Set([page]));
  // The section last shown on each page, so going back to a page keeps it.
  const [lastView, setLastView] = useState<Partial<Record<AdminPageId, string>>>({});

  useEffect(() => {
    setOpened((s) => (s.has(page) ? s : new Set(s).add(page)));
    if (view) setLastView((m) => (m[page] === view ? m : { ...m, [page]: view }));
  }, [page, view]);

  const go = (p: AdminPageId, v?: string | null) => {
    const href = adminHref(p, v ?? lastView[p]);
    router.replace(href.replace(/^\/admin/, pathname), { scroll: false });
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <div className={`mx-auto px-4 pb-6 ${FULL_WIDTH.has(`${page}/${view}`) ? "w-full" : "container max-w-6xl"}`}>
        {/* The menu stays at the top of the screen, so on a phone a page is
            always one tap away however far down a table the reader is. The
            title only fits beside it from sm up. Four pages and Review fit a
            phone's width. */}
        <div data-admin-tabbar className="sticky top-0 z-20 -mx-4 px-4 py-3 sm:py-4 mb-3 sm:mb-2 bg-gray-50/90 dark:bg-gray-950/90 backdrop-blur flex items-center justify-between gap-3">
          <h1 className="sr-only sm:not-sr-only text-xl font-semibold text-gray-900 dark:text-gray-50 tracking-tight">Tigertest admin</h1>
          <div role="tablist" className="flex items-center gap-1 w-full sm:w-auto overflow-x-auto [scrollbar-width:none] bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800/80 rounded-lg p-1 shadow-sm">
            {ADMIN_PAGES.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={page === t.id}
                onClick={() => go(t.id)}
                className={`flex-1 sm:flex-none text-sm font-medium rounded-md px-3 py-2 sm:py-1.5 whitespace-nowrap transition-colors ${
                  page === t.id
                    ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-50"
                }`}
              >
                {t.label}
              </button>
            ))}
            {/* John's separate review dashboard, behind its own login. Only linked. */}
            <a
              href={REVIEW_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 text-sm font-medium rounded-md px-3 py-2 sm:py-1.5 whitespace-nowrap text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-50"
            >
              Review
              <ExternalLink className="h-3 w-3" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        {ADMIN_PAGES.filter((t) => opened.has(t.id) || t.id === page).map((t) => (
          <div key={t.id} role="tabpanel" hidden={t.id !== page}>
            {t.id === "home" && <HomePage />}
            {t.id === "money" && <MoneyPage />}
            {t.id !== "home" && (
              <Sections
                page={t.id}
                view={(t.id === page ? view : lastView[t.id]) ?? ADMIN_VIEWS[t.id][0].id}
                onView={(v) => go(t.id, v)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const isAdmin = useAdmin();
  const router = useRouter();

  useEffect(() => {
    if (authLoading) return;
    if (!user) return void router.push("/login");
    if (!isAdmin) router.push("/");
  }, [user, authLoading, isAdmin, router]);

  if (authLoading || !user || !isAdmin) {
    return (
      <div className="flex-1 bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand" />
      </div>
    );
  }

  return (
    <Suspense fallback={<TabLoading />}>
      <AdminTabs />
    </Suspense>
  );
}

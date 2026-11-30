"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { deleteDoc, doc } from "firebase/firestore";
import { ChevronLeft, ChevronRight, RefreshCw, Search, Sparkles, Trash2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { CARD, TableScroll, TabError, TabHeader, TabLoading, useAdminFetch } from "@/components/admin/AdminTabParts";
import { regionOfTest } from "@/lib/region";
import { BlockedEmailDomainsCard } from "@/components/admin/BlockedEmailDomainsCard";
import { SyncErrorsCard } from "@/components/admin/SyncErrorsCard";

// The Users tab on /admin: the 100 most recently active accounts (search,
// filter, delete), DMV pass rate by state and Super Amazing adoption, from
// /api/admin/users. Trends, revenue and paywalls are on the other tabs.
// The accounts are a table from sm up and a card list on a phone.

interface UserData {
  uid: string;
  email: string;
  selectedState: string | null;
  /** ISO country from the signup's IP, else the last paywall view's; older payloads lack it. */
  country?: string | null;
  /** The country they picked on the site (lib/region), a fallback. */
  region?: string | null;
  /** The test they signed up for: their first visit's test landing, else their current test. */
  test: { id: string; name: string; source: "landing" | "current" };
  lastUpdated: string | null;
  createdAt: string | null;
  testsCompleted: number;
  trainingQuestionsAnswered: number;
  testQuestionsAnswered: number;
  isPremium: boolean;
  convertedPaywall: { key: string; label: string; location: string } | null;
  superAmazingEligible: boolean;
  superAmazingEnabled: boolean;
}

interface UsersPayload {
  users: UserData[];
  totalUsers: number;
  superAmazing: { eligibleUsers: number; enabledUsers: number; everEnabledUsers: number };
}

const PAGE_SIZE = 20;

const REGION_NAMES = (() => {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" });
  } catch {
    return null;
  }
})();
/**
 * A flag picture, not an emoji: Windows has no flag emoji and shows two
 * letters instead. flagcdn serves every ISO 3166 flag as an SVG.
 */
function FlagImg({ iso }: { iso: string }) {
  if (!/^[A-Z]{2}$/.test(iso)) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/${iso.toLowerCase()}.svg`}
      alt=""
      width={18}
      height={13}
      loading="lazy"
      className="inline-block h-[13px] w-[18px] rounded-[2px] object-cover align-[-2px] ring-1 ring-black/10 dark:ring-white/15"
    />
  );
}
/**
 * The account's country: its signup or paywall country, else the one it
 * picked, else the country of its test (worldwide tests have none).
 */
function countryOf(u: UserData): { iso: string; name: string; source: string } | null {
  const testRegion = regionOfTest(u.test.id);
  const [raw, source] = u.country
    ? [u.country, "From their signup or paywall view"]
    : u.region
      ? [u.region, "The country they picked"]
      : testRegion !== "GLOBAL"
        ? [testRegion, "The country of their test"]
        : [null, ""];
  if (!raw || raw === "ZZ" || raw === "GLOBAL") return null;
  const upper = raw.toUpperCase();
  const iso = upper === "UK" ? "GB" : upper;
  return { iso, name: REGION_NAMES?.of(iso) ?? iso, source };
}
function Country({ u }: { u: UserData }) {
  const c = countryOf(u);
  if (!c) return <span className="text-gray-400" title="Unknown, and their test is worldwide">·</span>;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap" title={c.source}>
      <FlagImg iso={c.iso} /> {c.name}
    </span>
  );
}

const formatDate = (dateString: string) =>
  new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const cardClass = `${CARD} mb-4`;

// ─── Pieces shared by the table row and the phone card ──────────────────────

function UserId({ u }: { u: UserData }) {
  return (
    <div className="flex items-center gap-1.5 min-w-0">
      <span className="text-xs text-gray-600 dark:text-gray-300 font-mono truncate">{u.uid}</span>
      {u.isPremium && (
        <Image src="/tiger_face_01.png" alt="Premium user" width={20} height={20} title="Premium user" className="w-5 h-5 shrink-0" />
      )}
      {u.superAmazingEnabled ? (
        <span title="Super Amazing Mode on" className="shrink-0">
          <Sparkles className="h-4 w-4 text-amber-500 dark:text-amber-400" />
        </span>
      ) : u.superAmazingEligible ? (
        <span title="8/8 complete, Super Amazing Mode unlocked but not turned on" className="shrink-0">
          <Sparkles className="h-4 w-4 text-gray-300" />
        </span>
      ) : null}
    </div>
  );
}

function TestBadge({ u }: { u: UserData }) {
  return (
    <span
      className="inline-flex items-center px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded text-xs font-medium"
      title={u.test.source === "landing" ? "From their signup landing page" : "Their current test (no test landing on signup)"}
    >
      {u.test.name}
      {u.test.id === "dmv" && u.selectedState && ` · ${u.selectedState}`}
    </span>
  );
}

function ConvertedVia({ u }: { u: UserData }) {
  if (u.convertedPaywall) {
    return (
      <span
        className="inline-flex items-center px-2 py-1 bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-300 rounded text-xs font-medium"
        title={u.convertedPaywall.key}
      >
        {u.convertedPaywall.label}
      </span>
    );
  }
  if (u.isPremium) return <span className="text-gray-500 dark:text-gray-400 text-xs">Unknown</span>;
  return <span className="text-gray-500 dark:text-gray-400">-</span>;
}

function DeleteButton({ uid, deleting, onDelete }: { uid: string; deleting: string | null; onDelete: (uid: string) => void }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onDelete(uid)}
      disabled={deleting === uid}
      aria-label="Delete user"
      className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950"
    >
      {deleting === uid ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
    </Button>
  );
}

export function UsersTab() {
  const { data, setData, error, loading, refreshing, updating, reload } = useAdminFetch<UsersPayload>("/api/admin/users");
  const [deleting, setDeleting] = useState<string | null>(null);
  const [usersPage, setUsersPage] = useState(0);
  const [userSearch, setUserSearch] = useState("");
  const [testFilter, setTestFilter] = useState<string>("all");
  const [premiumOnly, setPremiumOnly] = useState(false);

  useEffect(() => {
    setUsersPage(0);
  }, [userSearch, testFilter, premiumOnly]);

  if (loading) return <TabLoading />;
  if (error || !data) return <TabError message={error || "Failed to load users"} />;

  const { users, superAmazing } = data;

  const deleteUser = async (uid: string) => {
    if (!confirm(`Delete user ${uid}? This cannot be undone.`)) return;
    setDeleting(uid);
    try {
      await deleteDoc(doc(db, "users", uid));
      setData((d) => (d ? { ...d, users: d.users.filter((u) => u.uid !== uid), totalUsers: d.totalUsers - 1 } : d));
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user");
    } finally {
      setDeleting(null);
    }
  };

  const filteredUsers = users.filter((u) => {
    if (premiumOnly && !u.isPremium) return false;
    if (testFilter !== "all" && u.test.id !== testFilter) return false;
    if (userSearch.trim()) {
      const q = userSearch.trim().toLowerCase();
      if (!`${u.email || ""} ${u.uid}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const usersPageCount = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const usersPageSafe = Math.min(usersPage, usersPageCount - 1);
  const visibleUsers = filteredUsers.slice(usersPageSafe * PAGE_SIZE, usersPageSafe * PAGE_SIZE + PAGE_SIZE);

  const availableTests = Array.from(new Map(users.map((u) => [u.test.id, u.test.name])).entries()).sort((a, b) =>
    a[1].localeCompare(b[1]),
  );

  return (
    <>
      <TabHeader
        subtitle={<>{data.totalUsers.toLocaleString()} accounts · table shows the 100 most recently active</>}
        onRefresh={() => reload(true)}
        refreshing={refreshing}
        updating={updating}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 mb-4">
        {/* Super Amazing adoption */}
        <div className={`${cardClass} mb-0`}>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-amber-500 dark:text-amber-400" />
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-50">Super Amazing Mode</h2>
          </div>
          <p className="text-3xl font-semibold tabular-nums text-gray-900 dark:text-gray-50">{superAmazing.enabledUsers}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            on now · {superAmazing.eligibleUsers} earned it · {superAmazing.everEnabledUsers} ever turned it on
          </p>
        </div>
      </div>

      {/* User List */}
      <div className={cardClass}>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-4">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-50">
            Recent users{" "}
            <span className="font-normal text-gray-500 dark:text-gray-400">
              ({filteredUsers.length}
              {filteredUsers.length !== users.length ? ` of ${users.length}` : ""})
            </span>
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[12rem] sm:flex-none">
              <Search className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search email or UID"
                className="pl-8 pr-3 py-1.5 text-sm border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md focus:outline-none focus:ring-1 focus:ring-brand w-full sm:w-56"
              />
            </div>
            <select
              value={testFilter}
              onChange={(e) => setTestFilter(e.target.value)}
              className="text-sm border border-gray-300 dark:border-gray-700 rounded-md px-2 py-1.5 bg-white dark:bg-gray-900 focus:outline-none focus:ring-1 focus:ring-brand max-w-full"
            >
              <option value="all">All tests</option>
              {availableTests.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
            <label className="inline-flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-200 cursor-pointer select-none">
              <input type="checkbox" checked={premiumOnly} onChange={(e) => setPremiumOnly(e.target.checked)} className="rounded" />
              Premium only
            </label>
          </div>
        </div>

        {/* Phone: one card per account */}
        <ul className="sm:hidden divide-y divide-gray-200 dark:divide-gray-800 -mt-2">
          {visibleUsers.map((u) => (
            <li key={u.uid} className="py-3 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <UserId u={u} />
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <TestBadge u={u} />
                  {(u.convertedPaywall || u.isPremium) && <ConvertedVia u={u} />}
                </div>
                <p className="mt-1.5 text-xs text-gray-600 dark:text-gray-300"><Country u={u} /></p>
                <p className="mt-1.5 text-xs text-gray-600 dark:text-gray-300">
                  <span className="font-medium">{u.trainingQuestionsAnswered}</span> training ·{" "}
                  <span className="font-medium">{u.testQuestionsAnswered}</span> test Qs ({u.testsCompleted} tests)
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {u.lastUpdated ? `Active ${formatDate(u.lastUpdated)}` : "Never active"}
                </p>
              </div>
              <DeleteButton uid={u.uid} deleting={deleting} onDelete={deleteUser} />
            </li>
          ))}
          {visibleUsers.length === 0 && <li className="py-3 text-sm text-gray-500 dark:text-gray-400">No accounts match.</li>}
        </ul>

        {/* From sm up: the table */}
        <TableScroll className="hidden sm:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">ID</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Test</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Country</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Last Active</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Training Qs</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Test Qs</th>
                <th className="text-left py-3 px-4 font-medium text-gray-500 dark:text-gray-400">Converted Via</th>
                <th className="text-right py-3 px-4 font-medium text-gray-500 dark:text-gray-400"></th>
              </tr>
            </thead>
            <tbody>
              {visibleUsers.map((u) => (
                <tr key={u.uid} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="py-3 px-4">
                    <UserId u={u} />
                  </td>
                  <td className="py-3 px-4">
                    <TestBadge u={u} />
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                    <Country u={u} />
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300 whitespace-nowrap">
                    {u.lastUpdated ? formatDate(u.lastUpdated) : <span className="text-gray-500 dark:text-gray-400">Never</span>}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium">{u.trainingQuestionsAnswered}</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-medium">{u.testQuestionsAnswered}</span>
                    <span className="text-gray-500 dark:text-gray-400 text-xs ml-1">({u.testsCompleted} tests)</span>
                  </td>
                  <td className="py-3 px-4">
                    <ConvertedVia u={u} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <DeleteButton uid={u.uid} deleting={deleting} onDelete={deleteUser} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableScroll>

        {usersPageCount > 1 && (
          <div className="flex items-center justify-between mt-4 text-sm text-gray-600 dark:text-gray-300">
            <span>
              {usersPageSafe * PAGE_SIZE + 1} to {Math.min((usersPageSafe + 1) * PAGE_SIZE, filteredUsers.length)} of {filteredUsers.length}
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setUsersPage((p) => Math.max(0, p - 1))} disabled={usersPageSafe === 0} aria-label="Previous page">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-xs whitespace-nowrap">
                Page {usersPageSafe + 1} of {usersPageCount}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setUsersPage((p) => Math.min(usersPageCount - 1, p + 1))}
                disabled={usersPageSafe >= usersPageCount - 1}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <SyncErrorsCard />
      <BlockedEmailDomainsCard />
    </>
  );
}

"use client";

// /teach: the instructor landing, or (signed in with classes) your classes:
// totals across them, then one card per class (owned or co-taught) with its
// students, activity, accuracy and weakest topic, and Copy all class links.

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Copy, Loader2, Plus, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { classUrl, teachFetch } from "@/lib/teachClient";
import { quizFetch } from "@/lib/quizClient";
import { TeachLanding } from "@/components/teach/TeachLanding";
import { TeachQuizzes } from "@/components/teach/TeachQuizzes";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import { markTeacher, teachesHint } from "@/components/TeachLink";
import type { ClassOverviewStats, ClassSummary } from "@/lib/classes";
import type { QuizSummary } from "@/lib/quizzes";

export default function TeachPage() {
  const { user, loading } = useAuth();
  const c = useTeachCopy();
  const [classes, setClasses] = useState<ClassSummary[] | null>(null);
  const [quizzes, setQuizzes] = useState<QuizSummary[] | null>(null);
  const [stats, setStats] = useState<Record<string, ClassOverviewStats>>({});
  const [created, setCreated] = useState(0);
  const [invited, setInvited] = useState(0);
  const [copiedAll, setCopiedAll] = useState(false);
  // ?created=N&invited=M after making several classes at once on /teach/new.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const n = Number(q.get("created"));
    if (n > 0) setCreated(n);
    const i = Number(q.get("invited"));
    if (i > 0) setInvited(i);
  }, []);
  // Set before first paint, so a teacher opening /teach never sees the landing
  // flash up while sign-in settles on a fresh load (the server render is
  // always the landing, for crawlers and signed-out visitors).
  const [deviceTeaches, setDeviceTeaches] = useState(false);
  useLayoutEffect(() => setDeviceTeaches(!!teachesHint()), []);

  useEffect(() => {
    if (!user) {
      setClasses(null);
      setQuizzes(null);
      return;
    }
    // Quizzes load alongside classes so the page appears in one piece.
    quizFetch<{ quizzes: QuizSummary[] }>(user, "/api/quizzes")
      .then((d) => setQuizzes(d.quizzes))
      .catch(() => setQuizzes([]));
    teachFetch<{ classes: ClassSummary[] }>(user, "/api/classes")
      .then((d) => {
        setClasses(d.classes);
        markTeacher(user.uid, d.classes.length > 0);
      })
      .catch(() => setClasses([]));
    // The numbers come after the list, so the page never waits on them.
    teachFetch<{ stats: ClassOverviewStats[] }>(user, "/api/classes/overview")
      .then((d) => setStats(Object.fromEntries(d.stats.map((x) => [x.code, x]))))
      .catch(() => setStats({}));
  }, [user]);

  // Hold an empty page instead of the landing while we find out, unless this
  // device already knows the account has no classes; a teacher's page also
  // waits for their quizzes so that section never pops in late.
  const waiting = user
    ? (classes === null && teachesHint(user.uid) !== false) || (!!classes?.length && quizzes === null)
    : loading && deviceTeaches;
  if (waiting) {
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950 flex justify-center px-4 py-16" role="status">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" aria-hidden="true" />
        <span className="sr-only">{c.loadingClasses}</span>
      </div>
    );
  }

  if (!user || !classes?.length) return <TeachLanding signedIn={!!user} />;

  const all = Object.values(stats);
  const totals = {
    students: classes.reduce((n, cl) => n + (stats[cl.code]?.memberCount ?? cl.memberCount), 0),
    active: all.reduce((n, x) => n + x.activeThisWeek, 0),
    answered: all.reduce((n, x) => n + x.answered, 0),
    correct: all.reduce((n, x) => n + x.correct, 0),
  };
  const statBox = "rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-3";

  const copyAll = async () => {
    const text = classes.map((cl) => `${cl.name} (${cl.examName}): ${classUrl(cl.code)}`).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      // Clipboard blocked: each class page shows its own link.
    }
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <div className="relative">
        <div className="relative container mx-auto px-4 sm:px-6 py-10 max-w-3xl">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-sm font-medium text-brand-dark">{c.forTeachers}</p>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">{c.yourClasses}</h1>
            </div>
            <Link href="/teach/new" className="inline-flex items-center gap-1.5 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-2.5 text-sm font-medium">
              <Plus className="w-4 h-4" aria-hidden="true" /> {c.newClass}
            </Link>
          </div>
          {created > 0 && (
            <p role="status" className="mb-4 rounded-lg border border-green-300 dark:border-green-800 bg-green-50 dark:bg-green-950/40 px-4 py-3 text-sm text-green-900 dark:text-green-100">
              {c.createdClasses(created)}{invited > 0 ? ` ${c.invitesSent(invited)}` : ""}
            </p>
          )}
          {classes.length > 1 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              <div className={statBox}><p className="text-xs text-gray-600 dark:text-gray-300">{c.statClasses}</p><p className="text-xl font-bold text-gray-900 dark:text-gray-50">{classes.length}</p></div>
              <div className={statBox}><p className="text-xs text-gray-600 dark:text-gray-300">{c.statStudents}</p><p className="text-xl font-bold text-gray-900 dark:text-gray-50">{totals.students.toLocaleString(c.locale)}</p></div>
              <div className={statBox}><p className="text-xs text-gray-600 dark:text-gray-300">{c.activeThisWeek}</p><p className="text-xl font-bold text-gray-900 dark:text-gray-50">{all.length ? totals.active.toLocaleString(c.locale) : "-"}</p></div>
              <div className={statBox}><p className="text-xs text-gray-600 dark:text-gray-300">{c.classAccuracy}</p><p className="text-xl font-bold text-gray-900 dark:text-gray-50">{totals.answered ? `${Math.round((totals.correct / totals.answered) * 100)}%` : "-"}</p></div>
            </div>
          )}
          <ul className="space-y-3">
            {classes.map((cl) => {
              const st = stats[cl.code];
              const facts = st
                ? [
                    st.memberCount ? c.activeCount(st.activeThisWeek) : null,
                    st.answered ? c.correctPct(Math.round((st.correct / st.answered) * 100)) : null,
                    st.weakestTopic ? c.weakestTopic(st.weakestTopic) : null,
                  ].filter(Boolean)
                : [];
              return (
                <li key={cl.code}>
                  <Link
                    href={`/teach/classes/${cl.code}`}
                    className="flex items-center gap-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-5 py-4 hover:border-gray-400 dark:hover:border-gray-600 hover:shadow-md transition-shadow"
                  >
                    <div className="w-11 h-11 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-brand-dark" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-900 dark:text-gray-50 truncate">
                        {cl.name}
                        {cl.role === "coteacher" && (
                          <span className="ml-2 align-middle rounded-sm bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 text-[11px] font-medium text-gray-700 dark:text-gray-200">{c.coTeaching}</span>
                        )}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300 truncate">{[cl.examName, cl.school, c.classCode(cl.code)].filter(Boolean).join(" · ")}</p>
                      {cl.role === "owner" && (cl.ownerName || cl.pendingInvites) && (
                        <p className="text-sm text-gray-700 dark:text-gray-200 truncate">
                          {cl.ownerName && c.taughtBy(cl.teacherName)}
                          {cl.pendingInvites ? (
                            <span className={`${cl.ownerName ? "ml-2 " : ""}rounded-sm bg-amber-100 dark:bg-amber-900/50 px-1.5 py-0.5 text-[11px] font-medium text-amber-900 dark:text-amber-100`}>{c.invitePending}</span>
                          ) : null}
                        </p>
                      )}
                      {facts.length > 0 && <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{facts.join(" · ")}</p>}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300 flex-shrink-0">
                      {c.students(st?.memberCount ?? cl.memberCount)}
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          {classes.length > 1 && (
            <button
              type="button"
              onClick={() => void copyAll()}
              className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-sm text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-gray-800"
            >
              {copiedAll ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
              {copiedAll ? c.copiedAllLinks : c.copyAllLinks}
            </button>
          )}
          <TeachQuizzes quizzes={quizzes ?? []} />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-8">
            <button type="button" className="underline" onClick={() => setClasses([])}>
              {c.howClassesWork}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

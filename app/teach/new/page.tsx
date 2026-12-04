"use client";

// Make a class, or several at once: pick any tests on the site (a state for
// DMV; a state version for real estate and insurance, or national), name each
// class, and say how students know you. ?exam=<catalog id> preselects a test
// (from /teach). One test opens its class page; several go back to /teach.
// Signed-out teachers fill the form first; sign-in is asked for only when they
// press Create (Nov 2026: bouncing them to /login on open lost 7 in 8). The
// draft is kept in localStorage so a Google redirect or the email signup page
// comes back to it, and the class is made as soon as the account is there.

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/AuthContext";
import { WebViewGoogleWarning } from "@/components/WebViewGoogleWarning";
import { useGuestGoogleSignup } from "@/components/GuestSaveCard";
import { useIsNativeApp } from "@/hooks/useIsNativeApp";
import { teachFetch } from "@/lib/teachClient";
import { markTeacher } from "@/components/TeachLink";
import { trackTeachStep } from "@/lib/teachTracking";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import { DMV_EXAM_ID, MAX_CLASSES_PER_CREATE, classExamGroups, cleanEmail, type ClassExamChoice } from "@/lib/classes";

const DRAFT_KEY = "tigertest-teach-draft";

/** One class to make: its test, state choice and name. */
interface Item {
  exam: string;
  stateKey: string;
  name: string;
  /** "Taught by someone else?" opened: this class's instructor and their email. */
  other?: boolean;
  teacherName?: string;
  inviteEmail?: string;
}

interface Draft {
  items?: Item[];
  /** Drafts from before several classes at once (one test). */
  exam?: string;
  stateKey?: string;
  name?: string;
  teacherName?: string;
  school?: string;
  /** Create was pressed while signed out: make the class once signed in. */
  pending?: boolean;
}

function readDraft(): Draft {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}") as Draft;
  } catch {
    return {};
  }
}

function writeDraft(d: Draft | null) {
  try {
    if (d) localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
    else localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Storage blocked: the form still works, the draft just isn't kept.
  }
}

const fieldClass = "block text-sm font-medium text-gray-800 dark:text-gray-100 mb-1.5";

function NewClassForm() {
  const { user, loading } = useAuth();
  const c = useTeachCopy();
  const router = useRouter();
  const params = useSearchParams();
  const groups = useMemo(() => classExamGroups(), []);
  const all = useMemo(() => groups.flatMap((g) => g.exams), [groups]);
  const [query, setQuery] = useState("");
  const byId = useMemo(() => new Map(all.map((e) => [e.id, e])), [all]);
  const preset = byId.get(params.get("exam") ?? "");
  const [items, setItems] = useState<Item[]>(() => (preset ? [{ exam: preset.id, stateKey: "", name: "" }] : []));
  const [picking, setPicking] = useState(() => !preset);
  const [teacherName, setTeacherName] = useState("");
  const [school, setSchool] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [askSignIn, setAskSignIn] = useState(false);
  const [restored, setRestored] = useState(false);
  const isNative = useIsNativeApp();
  const { signUp: googleSignUp, busy: googleBusy, error: googleError } = useGuestGoogleSignup();

  // A "Create a free class" click; the form now shows to everyone.
  useEffect(() => {
    trackTeachStep("new_open");
    trackTeachStep("new_form");
  }, []);

  // Bring back a draft left before a sign-in detour (or a reload).
  useEffect(() => {
    const d = readDraft();
    const saved = (d.items ?? (d.exam ? [{ exam: d.exam, stateKey: d.stateKey ?? "", name: d.name ?? "" }] : [])).filter((i) => byId.has(i.exam));
    if (saved.length && !params.get("exam")) {
      setItems((cur) => (cur.length ? cur : saved));
      setPicking(false);
    }
    if (d.teacherName) setTeacherName(d.teacherName);
    if (d.school) setSchool(d.school);
    setRestored(true);
  }, [byId, params]);

  useEffect(() => {
    if (user?.displayName) setTeacherName((t) => t || user.displayName!);
  }, [user]);

  // Keep the draft as they type, so nothing is lost on the way to sign in.
  useEffect(() => {
    if (!restored || user) return;
    const prev = readDraft();
    writeDraft({ items, teacherName, school, pending: prev.pending });
  }, [restored, user, items, teacherName, school]);

  const here = `/teach/new${params.get("exam") ? `?exam=${params.get("exam")}` : ""}`;

  const q = query.trim().toLowerCase();
  const filtered = groups
    .map((g) => ({ ...g, exams: g.exams.filter((e) => !q || `${e.name} ${e.org}`.toLowerCase().includes(q)) }))
    .filter((g) => g.exams.length);

  const matchCount = filtered.reduce((n, g) => n + g.exams.length, 0);

  // The picker closes on pick, so focus moves to the new class's name; it
  // opens on "Add another test", so focus moves to its search box.
  const nameRefs = useRef<Map<number, HTMLInputElement>>(new Map());
  const searchRef = useRef<HTMLInputElement | null>(null);
  const [focusTo, setFocusTo] = useState<number | "search" | null>(null);
  useEffect(() => {
    if (focusTo === "search") searchRef.current?.focus();
    else if (typeof focusTo === "number") nameRefs.current.get(focusTo)?.focus();
    if (focusTo !== null) setFocusTo(null);
  }, [focusTo]);

  const pick = (e: ClassExamChoice) => {
    // A lone class is named by hand; once there are several, each starts with
    // its test's short name so a program can be set up in one go.
    setItems((cur) => [
      ...cur.map((it) => (it.name.trim() ? it : { ...it, name: byId.get(it.exam)?.shortName ?? "" })),
      { exam: e.id, stateKey: "", name: cur.length ? e.shortName : "" },
    ]);
    setPicking(false);
    setQuery("");
    setError("");
    setFocusTo(items.length);
  };
  const update = (i: number, patch: Partial<Item>) => setItems((cur) => cur.map((it, j) => (j === i ? { ...it, ...patch } : it)));
  const remove = (i: number) => {
    setItems((cur) => cur.filter((_, j) => j !== i));
    if (items.length === 1) {
      setPicking(true);
      setFocusTo("search");
    }
  };
  const openPicker = () => {
    setPicking(true);
    setFocusTo("search");
  };

  const multi = items.length > 1;
  const validate = (): string => {
    if (!items.length) return c.errPickTest;
    if (items.some((it) => byId.get(it.exam)?.stateRequired && !it.stateKey)) return c.errPickState;
    if (items.some((it) => !it.name.trim())) return multi ? c.errNameEach : c.errNameClass;
    if (!teacherName.trim()) return c.errTeacherName;
    if (items.some((it) => it.other && it.inviteEmail?.trim() && !cleanEmail(it.inviteEmail))) return c.errTeacherEmail;
    return "";
  };

  // DMV keeps examId "dmv" and sends the state; a state version is its own exam id.
  const toClass = (it: Item) => {
    const [stateExamId, stateCode] = it.stateKey.split("|");
    const dmv = it.exam === DMV_EXAM_ID;
    return {
      name: it.name,
      examId: dmv ? DMV_EXAM_ID : stateExamId || it.exam,
      ...(dmv ? { state: stateCode } : {}),
      ...(it.other && it.teacherName?.trim() ? { teacherName: it.teacherName } : {}),
      ...(it.other && it.inviteEmail?.trim() ? { inviteEmail: it.inviteEmail } : {}),
    };
  };

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const problem = validate();
    if (problem) return setError(problem);
    trackTeachStep("new_submit");
    if (!user) {
      writeDraft({ items, teacherName, school, pending: true });
      setError("");
      setAskSignIn(true);
      return;
    }
    setBusy(true);
    setError("");
    try {
      // One class taught by you keeps the original single-class call; anything
      // else goes as a batch (it can carry each class's own teacher and invite).
      if (items.length === 1 && !items[0].other) {
        const { code } = await teachFetch<{ code: string }>(user, "/api/classes", {
          method: "POST",
          body: JSON.stringify({ ...toClass(items[0]), teacherName, school }),
        });
        markTeacher(user.uid, true);
        writeDraft(null);
        router.push(`/teach/classes/${code}`);
      } else {
        const { codes, invites } = await teachFetch<{ codes: string[]; invites: unknown[] }>(user, "/api/classes", {
          method: "POST",
          body: JSON.stringify({ classes: items.map(toClass), teacherName, school }),
        });
        markTeacher(user.uid, true);
        writeDraft(null);
        router.push(codes.length === 1 ? `/teach/classes/${codes[0]}` : `/teach?created=${codes.length}&invited=${invites.length}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : c.errCreate);
      setBusy(false);
    }
  };

  // Signed in after pressing Create (Google popup, a Google redirect or the
  // email signup page): make the class straight away.
  const autoSubmitted = useRef(false);
  useEffect(() => {
    if (!user || !restored || autoSubmitted.current || !readDraft().pending) return;
    if (validate()) return;
    autoSubmitted.current = true;
    setAskSignIn(false);
    void submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, restored, items, teacherName]);

  if (loading) return <div className="flex-1 bg-gray-50 dark:bg-gray-950" />;

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 py-10 max-w-2xl">
        <Link href="/teach" className="text-sm text-gray-600 dark:text-gray-300 underline">{user ? c.yourClasses : c.back}</Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mt-3 mb-6">{c.newClassTitle}</h1>
        <form onSubmit={submit} className="space-y-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6">
          <div className="space-y-3">
            <p className={fieldClass}>{c.test}</p>
            <p className="sr-only" aria-live="polite">
              {picking && q ? c.testsMatch(matchCount) : ""}
            </p>
            {items.map((it, i) => {
              const choice = byId.get(it.exam)!;
              const stateOptions = choice.states ?? [];
              return (
                <div key={`${it.exam}-${i}`} className="rounded-xl border-2 border-gray-900 dark:border-gray-50 px-4 py-3 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-gray-900 dark:text-gray-50">{choice.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{choice.org}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(i)}
                      aria-label={multi ? c.removeTestAria(choice.name) : c.changeTestAria(choice.name)}
                      className="-my-1 py-1 text-sm underline text-gray-700 dark:text-gray-200 flex-shrink-0 inline-flex items-center gap-1"
                    >
                      {multi ? <X className="w-4 h-4" aria-hidden="true" /> : c.change}
                    </button>
                  </div>
                  {stateOptions.length > 0 && (
                    <div>
                      <label htmlFor={`class-state-${i}`} className={fieldClass}>
                        {c.state} {!choice.stateRequired && <span className="font-normal text-gray-500 dark:text-gray-400">{c.optional}</span>}
                      </label>
                      <select
                        id={`class-state-${i}`}
                        value={it.stateKey}
                        onChange={(e) => update(i, { stateKey: e.target.value })}
                        className="w-full h-10 rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-50 px-3 text-base md:text-sm"
                      >
                        <option value="">{choice.stateRequired ? c.chooseState : c.nationalNoState}</option>
                        {stateOptions.map((st) => (
                          <option key={st.code} value={`${st.id}|${st.code}`}>{st.name}</option>
                        ))}
                      </select>
                    </div>
                  )}
                  <div>
                    <label htmlFor={`class-name-${i}`} className={fieldClass}>{c.className}</label>
                    <Input
                      id={`class-name-${i}`}
                      ref={(el) => { if (el) nameRefs.current.set(i, el); else nameRefs.current.delete(i); }}
                      value={it.name}
                      onChange={(e) => update(i, { name: e.target.value })}
                      placeholder={c.classNamePlaceholder}
                      aria-label={multi ? c.classNameFor(choice.name) : undefined}
                      maxLength={40}
                    />
                  </div>
                  {it.other ? (
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor={`class-teacher-${i}`} className={fieldClass}>{c.classTeacher}</label>
                        <Input id={`class-teacher-${i}`} value={it.teacherName ?? ""} onChange={(e) => update(i, { teacherName: e.target.value })} placeholder={c.teacherPlaceholder} maxLength={40} />
                      </div>
                      <div>
                        <label htmlFor={`class-teacher-email-${i}`} className={fieldClass}>
                          {c.classTeacherEmail} <span className="font-normal text-gray-500 dark:text-gray-400">{c.optional}</span>
                        </label>
                        <Input id={`class-teacher-email-${i}`} type="email" autoComplete="off" value={it.inviteEmail ?? ""} onChange={(e) => update(i, { inviteEmail: e.target.value })} placeholder={c.invitePlaceholder} maxLength={254} />
                      </div>
                      <p className="sm:col-span-2 text-xs text-gray-500 dark:text-gray-400 -mt-1">{c.classTeacherEmailHint}</p>
                    </div>
                  ) : (
                    <button type="button" onClick={() => update(i, { other: true })} className="text-sm underline text-gray-700 dark:text-gray-200">
                      {c.taughtBySomeoneElse}
                    </button>
                  )}
                </div>
              );
            })}
            {picking ? (
              <div className="rounded-xl border border-gray-200 dark:border-gray-800 has-[input:focus]:border-[#1d4ed8] has-[input:focus]:ring-1 has-[input:focus]:ring-[#1d4ed8] dark:has-[input:focus]:border-[#93c5fd] dark:has-[input:focus]:ring-[#93c5fd]">
                <div className="relative border-b border-gray-200 dark:border-gray-800">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                  <input
                    ref={searchRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={c.searchPlaceholder}
                    aria-label={c.searchAria}
                    className="w-full bg-transparent pl-9 pr-10 py-3 text-base md:text-sm text-gray-900 dark:text-gray-50 outline-none focus-in-parent"
                  />
                  {items.length > 0 && (
                    <button type="button" onClick={() => { setPicking(false); setQuery(""); }} aria-label={c.close} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50">
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <div className="max-h-80 overflow-y-auto p-2">
                  {filtered.length === 0 && <p className="text-sm text-gray-500 dark:text-gray-400 p-3">{c.noTestMatches(query)}</p>}
                  {filtered.map((g) => (
                    <div key={g.title} className="mb-2">
                      <p className="px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{g.title}</p>
                      {g.exams.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          onClick={() => pick(e)}
                          className="w-full text-left rounded-lg px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                        >
                          <span className="block text-sm font-medium text-gray-900 dark:text-gray-50">{e.name}</span>
                          <span className="block text-xs text-gray-500 dark:text-gray-400 truncate">{e.org}</span>
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : items.length < MAX_CLASSES_PER_CREATE ? (
              <div>
                <button
                  type="button"
                  onClick={openPicker}
                  className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-gray-400 dark:border-gray-600 px-3 py-2 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" /> {c.addAnotherTest}
                </button>
                {items.length === 1 && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">{c.multiHint}</p>}
              </div>
            ) : (
              <p className="text-xs text-gray-500 dark:text-gray-400">{c.maxTests(MAX_CLASSES_PER_CREATE)}</p>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="teacher-name" className={fieldClass}>{c.yourName}</label>
              <Input id="teacher-name" value={teacherName} onChange={(e) => setTeacherName(e.target.value)} placeholder={c.teacherPlaceholder} maxLength={40} />
            </div>
            <div>
              <label htmlFor="school" className={fieldClass}>
                {c.school} <span className="font-normal text-gray-500 dark:text-gray-400">{c.optional}</span>
              </label>
              <Input id="school" value={school} onChange={(e) => setSchool(e.target.value)} placeholder={c.schoolPlaceholder} maxLength={40} />
            </div>
          </div>
          {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
          {askSignIn && !user ? (
            <div role="region" aria-label={c.saveClassAria} className="rounded-xl border-2 border-gray-900 dark:border-gray-50 p-4 space-y-3">
              <p className="font-semibold text-gray-900 dark:text-gray-50">{c.lastStepTitle}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{c.lastStepBody}</p>
              {!isNative && (
                <WebViewGoogleWarning onGoogleSignIn={googleSignUp} disabled={googleBusy} className="h-10 border w-full" />
              )}
              <Button asChild className="w-full h-10 bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
                <Link href={`/signup?redirect=${encodeURIComponent(here)}`}>{c.signUpEmail}</Link>
              </Button>
              {googleError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{c.googleFailed}</p>}
              <p className="text-center text-sm text-gray-600 dark:text-gray-300">
                {c.haveAccount}{" "}
                <Link href={`/login?redirect=${encodeURIComponent(here)}`} className="font-semibold underline">{c.logIn}</Link>
              </p>
            </div>
          ) : (
          <Button type="submit" disabled={busy} className="w-full bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
            {busy ? c.creating : (<><Check className="w-4 h-4 mr-1.5" aria-hidden="true" /> {multi ? c.createClasses(items.length) : c.createClass}</>)}
          </Button>
          )}
          {!user && !askSignIn && <p className="text-xs text-gray-500 dark:text-gray-400">{c.freeSaveNote}</p>}
          <p className="text-xs text-gray-500 dark:text-gray-400">{c.studentsSeeNote}</p>
        </form>
      </div>
    </div>
  );
}

export default function NewClassPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-gray-50 dark:bg-gray-950" />}>
      <NewClassForm />
    </Suspense>
  );
}

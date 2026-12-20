"use client";

// Make a class, or several at once: pick any tests on the site (a state for
// DMV; a state version for real estate and insurance, or national), name each
// class, and say how students know you. ?exam=<catalog id> preselects a test
// (from /teach). One test opens its class page; several go back to /teach.
// A browser not yet known to teach is first asked "are you a teacher?"
// (components/teach/TeacherGate.tsx), since students were landing here by
// mistake; the form's "Not a teacher?" link opens the same screen.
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
import { useTranslation } from "@/contexts/LanguageContext";
import { classErrorMessage } from "@/i18n/classErrors";
import { useTeachCopy } from "@/components/teach/useTeachCopy";
import { TeacherGate, confirmTeacherRole, knownTeacher } from "@/components/teach/TeacherGate";
import { classPickerGroups, pickerExamIds } from "@/components/teach/classPicker";
import { teachGroupTitle } from "@/i18n/teachGroups";
import { DMV_EXAM_ID, MAX_CLASSES_PER_CREATE, cleanEmail, type ClassExamChoice } from "@/lib/classes";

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
const cardClass = "space-y-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-5 sm:p-6";
const classCardClass = "space-y-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-950 p-4";
const sectionTitleClass = "flex items-center gap-2.5 text-lg font-semibold text-gray-900 dark:text-gray-50";
const badgeClass = "inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gray-900 dark:bg-white text-sm font-bold text-white dark:text-gray-900";
const eyebrowClass = "text-xs font-bold uppercase tracking-widest text-gray-600 dark:text-gray-300";
const pillClass = "rounded-lg border px-4 py-2 text-sm font-medium transition-colors";
const pillOn = "border-gray-900 dark:border-gray-50 bg-gray-900 dark:bg-white text-white dark:text-gray-900";
const pillOff = "border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 hover:border-gray-900 dark:hover:border-gray-50";

function NewClassForm() {
  const { user, loading } = useAuth();
  const c = useTeachCopy();
  const { language } = useTranslation();
  const router = useRouter();
  const params = useSearchParams();
  const groups = useMemo(() => classPickerGroups(language), [language]);
  const all = useMemo(() => groups.flatMap((g) => g.exams), [groups]);
  const [query, setQuery] = useState("");
  const byId = useMemo(() => new Map(all.map((e) => [e.id, e])), [all]);
  const preset = byId.get(params.get("exam") ?? "");
  const [items, setItems] = useState<Item[]>(() => (preset ? [{ exam: preset.id, stateKey: "", name: preset.shortName }] : []));
  const [picking, setPicking] = useState(() => !preset);
  const [teacherName, setTeacherName] = useState("");
  const [school, setSchool] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [askSignIn, setAskSignIn] = useState(false);
  const [restored, setRestored] = useState(false);
  // The "are you a teacher?" screen, and whether its student box is open.
  const [gate, setGate] = useState(false);
  const [student, setStudent] = useState(false);
  const isNative = useIsNativeApp();
  const { signUp: googleSignUp, busy: googleBusy, error: googleError } = useGuestGoogleSignup();

  // A "Create a free class" click. The form itself counts once it shows,
  // which for a new browser is after the teacher question.
  useEffect(() => {
    trackTeachStep("new_open");
  }, []);
  useEffect(() => {
    if (restored && !loading && !gate) trackTeachStep("new_form");
  }, [restored, loading, gate]);

  // Bring back a draft left before a sign-in detour (or a reload).
  useEffect(() => {
    const d = readDraft();
    const saved = (d.items ?? (d.exam ? [{ exam: d.exam, stateKey: d.stateKey ?? "", name: d.name ?? "" }] : [])).filter((i) => pickerExamIds.has(i.exam));
    if (saved.length && !params.get("exam")) {
      setItems((cur) => (cur.length ? cur : saved));
      setPicking(false);
    }
    if (d.teacherName) setTeacherName(d.teacherName);
    if (d.school) setSchool(d.school);
    // Someone part-way through a class (a draft) has already said they teach.
    if (!saved.length && !d.pending && !knownTeacher()) setGate(true);
    setRestored(true);
  }, [params]);

  // An account that owns a class never sees the question.
  useEffect(() => {
    if (user && knownTeacher(user.uid)) setGate(false);
  }, [user]);

  useEffect(() => {
    if (user?.displayName) setTeacherName((t) => t || user.displayName!);
  }, [user]);

  // Keep the draft as they type, so nothing is lost on the way to sign in.
  useEffect(() => {
    if (!restored || user || gate) return;
    const prev = readDraft();
    writeDraft({ items, teacherName, school, pending: prev.pending });
  }, [restored, user, gate, items, teacherName, school]);

  const here = `/teach/new${params.get("exam") ? `?exam=${params.get("exam")}` : ""}`;

  const q = query.trim().toLowerCase();
  const filtered = groups
    .map((g) => ({ ...g, exams: g.exams.filter((e) => !q || e.search.includes(q)) }))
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
    // Each class starts with its test's short name, ready to edit.
    setItems((cur) => [...cur, { exam: e.id, stateKey: "", name: e.shortName }]);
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
          body: JSON.stringify({ classes: items.map(toClass), teacherName, school, language }),
        });
        markTeacher(user.uid, true);
        writeDraft(null);
        router.push(codes.length === 1 ? `/teach/classes/${codes[0]}` : `/teach?created=${codes.length}&invited=${invites.length}`);
      }
    } catch (err) {
      setError(classErrorMessage(err, language, c.errCreate));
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

  if (loading || !restored) return <div className="flex-1 bg-gray-50 dark:bg-gray-950" />;

  if (gate) {
    return (
      <div className="flex-1 bg-gray-50 dark:bg-gray-950">
        <TeacherGate
          student={student}
          onTeacher={() => {
            confirmTeacherRole();
            setGate(false);
            setStudent(false);
          }}
          onStudent={() => {
            trackTeachStep("gate_student");
            setStudent(true);
          }}
        />
      </div>
    );
  }

  const nextNumber = items.length + 1;
  const teacherOf = (it: Item) => (it.other ? it.teacherName?.trim() || it.inviteEmail?.trim() : teacherName.trim()) || "";

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 py-10 max-w-5xl">
        <Link href="/teach" className="text-sm text-gray-600 dark:text-gray-300 underline">{user ? c.yourClasses : c.back}</Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-50 mt-3">{c.newClassTitle}</h1>
        <p className="mt-2 mb-6 max-w-2xl text-gray-600 dark:text-gray-300">{c.newClassSub}</p>
        <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <div className="space-y-6 min-w-0">
            <section aria-labelledby="about-you" className={cardClass}>
              <h2 id="about-you" className={sectionTitleClass}><span className={badgeClass} aria-hidden="true">1</span> {c.aboutYou}</h2>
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
            </section>

            <section aria-labelledby="your-classes" className={cardClass}>
              <div>
                <h2 id="your-classes" className={sectionTitleClass}><span className={badgeClass} aria-hidden="true">2</span> {c.yourClasses}</h2>
                <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-300">{c.multiHint}</p>
              </div>
              <p className="sr-only" aria-live="polite">
                {picking && q ? c.testsMatch(matchCount) : ""}
              </p>
              {items.map((it, i) => {
                const choice = byId.get(it.exam)!;
                const stateOptions = choice.states ?? [];
                return (
                  <div key={`${it.exam}-${i}`} role="group" aria-label={c.classN(i + 1)} className={classCardClass}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className={eyebrowClass}>{c.classN(i + 1)}</p>
                        <p className="mt-1 font-semibold text-gray-900 dark:text-gray-50">{choice.name}</p>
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
                        maxLength={40}
                      />
                      <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">{c.classNameHint}</p>
                    </div>
                    <fieldset className="space-y-3">
                      <legend className={fieldClass}>{c.whoTeaches}</legend>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" aria-pressed={!it.other} onClick={() => update(i, { other: false })} className={`${pillClass} ${it.other ? pillOff : pillOn}`}>{c.teachMe}</button>
                        <button type="button" aria-pressed={!!it.other} onClick={() => update(i, { other: true })} className={`${pillClass} ${it.other ? pillOn : pillOff}`}>{c.teachOther}</button>
                      </div>
                      {it.other && (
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
                      )}
                    </fieldset>
                  </div>
                );
              })}
              {picking ? (
                <div role="group" aria-label={c.classN(nextNumber)} className={classCardClass}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className={eyebrowClass}>{c.classN(nextNumber)}</p>
                      <p className="mt-1 font-semibold text-gray-900 dark:text-gray-50">{c.whichTest}</p>
                    </div>
                    {items.length > 0 && (
                      <button type="button" onClick={() => { setPicking(false); setQuery(""); }} aria-label={c.close} className="-m-1.5 p-1.5 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50">
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 has-[input:focus]:border-[#1d4ed8] has-[input:focus]:ring-1 has-[input:focus]:ring-[#1d4ed8] dark:has-[input:focus]:border-[#93c5fd] dark:has-[input:focus]:ring-[#93c5fd]">
                    <div className="relative border-b border-gray-200 dark:border-gray-800">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                      <input
                        ref={searchRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={c.searchPlaceholder}
                        aria-label={c.searchAria}
                        className="w-full bg-transparent pl-9 pr-3 py-3 text-base md:text-sm text-gray-900 dark:text-gray-50 outline-none focus-in-parent"
                      />
                    </div>
                    <div className="max-h-80 overflow-y-auto p-2">
                      {filtered.length === 0 && <p className="text-sm text-gray-500 dark:text-gray-400 p-3">{c.noTestMatches(query)}</p>}
                      {filtered.map((g) => (
                        <div key={g.title} className="mb-2">
                          <p className="px-2 pt-2 pb-1 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">{teachGroupTitle(g.title, language)}</p>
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
                </div>
              ) : items.length < MAX_CLASSES_PER_CREATE ? (
                <button
                  type="button"
                  onClick={openPicker}
                  className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-gray-400 dark:border-gray-600 px-4 py-2.5 text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" /> {c.addClassN(nextNumber)}
                </button>
              ) : (
                <p className="text-xs text-gray-500 dark:text-gray-400">{c.maxTests(MAX_CLASSES_PER_CREATE)}</p>
              )}
            </section>
          </div>

          <aside aria-labelledby="class-summary" className={`${cardClass} lg:sticky lg:top-24`}>
            <h2 id="class-summary" className={eyebrowClass}>{c.summaryTitle}</h2>
            <ul className="space-y-2">
              {items.map((it, i) => (
                <li key={`${it.exam}-${i}`} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 px-3.5 py-2.5">
                  <p className="font-semibold text-gray-900 dark:text-gray-50 break-words">{it.name.trim() || c.classN(i + 1)}</p>
                  {teacherOf(it) && <p className="text-sm text-gray-600 dark:text-gray-300 break-words">{c.taughtBy(teacherOf(it))}</p>}
                </li>
              ))}
              {(picking || !items.length) && (
                <li className="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 px-3.5 py-2.5 text-sm text-gray-600 dark:text-gray-300">{c.classNPick(nextNumber)}</li>
              )}
            </ul>
            <p className="text-sm text-gray-600 dark:text-gray-300">{c.summaryNote}</p>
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
              <Button type="submit" disabled={busy} className="w-full h-11 bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
                {busy ? c.creating : (<><Check className="w-4 h-4 mr-1.5" aria-hidden="true" /> {multi ? c.createClasses(items.length) : c.createClass}</>)}
              </Button>
            )}
            {!user && !askSignIn && <p className="text-xs text-gray-500 dark:text-gray-400">{c.freeSaveNote}</p>}
            <button
              type="button"
              onClick={() => {
                trackTeachStep("gate_student");
                setStudent(true);
                setGate(true);
              }}
              className="block w-full text-center text-sm underline text-gray-700 dark:text-gray-200 py-1"
            >
              {c.notTeacher}
            </button>
          </aside>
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

"use client";

// A class link (tigertest.io/c/K7QF2): the student types the name their
// instructor knows them by and goes straight to the exam. No account.

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DMV_EXAM_ID, classExamHome, normalizeClassCode, type ClassPublicInfo } from "@/lib/classes";
import { getMembership, joinClass } from "@/lib/classProgress";
import { MEMBERSHIPS_CHANGED } from "@/lib/classMembershipSync";
import { trackClassJoinView } from "@/lib/teachTracking";
import { useTranslation } from "@/contexts/LanguageContext";
import { classJoinCopy, classJoinError } from "@/i18n/classJoin";
import { useAuth } from "@/contexts/AuthContext";
import { useStore } from "@/store/useStore";
import { useHydration } from "@/hooks/useHydration";
import { states } from "@/data/states";

const stateName = (code: string | null | undefined) => states.find((s) => s.code === code)?.name ?? code ?? "";

export default function JoinClassPage() {
  const params = useParams();
  const router = useRouter();
  const code = normalizeClassCode(String(params.code ?? ""));
  const [info, setInfo] = useState<ClassPublicInfo | null>(null);
  const [missing, setMissing] = useState(false);
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState<ReturnType<typeof classJoinError> | null>(null);
  const { language, englishLocale } = useTranslation();
  const c = classJoinCopy(language, englishLocale);
  const [busy, setBusy] = useState(false);
  const { user } = useAuth();
  const hydrated = useHydration();
  const selectedState = useStore((st) => st.selectedState);
  const setSelectedState = useStore((st) => st.setSelectedState);
  const isGuest = useStore((st) => st.isGuest);
  const startGuestSession = useStore((st) => st.startGuestSession);

  useEffect(() => {
    let alive = true;
    fetch(`/api/classes/${code}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: ClassPublicInfo) => {
        if (!alive) return;
        setInfo(data);
        trackClassJoinView(data.code);
        const existing = getMembership(data.code);
        if (existing) {
          setName(existing.name);
          setJoined(true);
        }
      })
      .catch(() => alive && setMissing(true));
    return () => {
      alive = false;
    };
  }, [code]);

  // Signing in brings the account's classes in after this page has loaded.
  useEffect(() => {
    if (!info) return;
    const read = () => {
      const existing = getMembership(info.code);
      if (existing) {
        setName(existing.name);
        setJoined(true);
      }
    };
    window.addEventListener(MEMBERSHIPS_CHANGED, read);
    return () => window.removeEventListener(MEMBERSHIPS_CHANGED, read);
  }, [info]);

  // A DMV class is for one state. A student practicing another state chooses:
  // switch (which resets their DMV progress, as Settings warns) or keep theirs.
  const dmvState = info?.examId === DMV_EXAM_ID ? info.state : undefined;
  const otherState = !!dmvState && hydrated && !!selectedState && selectedState !== dmvState ? selectedState : null;

  const submit = async (e: React.FormEvent, switchState = true) => {
    e.preventDefault();
    if (!info) return;
    if (!name.trim()) {
      setError("enterName");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await joinClass(info, name);
      if (dmvState) {
        if (!user && !isGuest) startGuestSession();
        if (!selectedState || (switchState && selectedState !== dmvState)) setSelectedState(dmvState);
      }
      router.push(classExamHome(info.examId));
    } catch (err) {
      setError(classJoinError(err));
      setBusy(false);
    }
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-gray-950 flex items-start justify-center px-4 py-12">
      <div className="w-full max-w-sm min-w-0 [overflow-wrap:anywhere] rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6">
        {missing ? (
          <>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-2">{c.missing(code)}</h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{c.checkLink}</p>
            <Link href="/tests" className="text-sm underline text-gray-900 dark:text-gray-50">{c.browse}</Link>
          </>
        ) : !info ? (
          <p role="status" className="text-sm text-gray-500 dark:text-gray-400">{c.finding}</p>
        ) : (
          <form onSubmit={submit}>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-1">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>{[info.school, info.teacherName].filter(Boolean).join(" · ")}</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-50">{joined ? c.joined : c.join}</h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 mb-5">
              {info.name} · {c.practice(info.examName)}
            </p>
            <label htmlFor="student-name" className="block text-sm text-gray-700 dark:text-gray-200 mb-1.5">
              {c.name}
            </label>
            <Input
              id="student-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              placeholder={c.placeholder}
              maxLength={40}
              autoComplete="off"
              autoFocus={!joined}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "student-name-error" : undefined}
            />
            {error && <p id="student-name-error" role="alert" className="text-sm text-red-600 dark:text-red-400 mt-2">{error === "missing" ? c.missing(code) : c[error]}</p>}
            {otherState && (
              <p className="text-sm text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950 rounded-lg px-3 py-2 mt-4">
                {c.stateWarning(stateName(dmvState), stateName(otherState))}
              </p>
            )}
            <Button type="submit" disabled={busy} className="w-full mt-4 h-auto min-h-10 whitespace-normal bg-black dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200">
              {busy ? c.joining : otherState ? c.switchState(stateName(dmvState)) : joined ? c.resume : c.start}
            </Button>
            {otherState && (
              <button
                type="button"
                disabled={busy}
                onClick={(e) => void submit(e as unknown as React.FormEvent, false)}
                className="w-full mt-2 text-sm underline text-gray-700 dark:text-gray-200"
              >
                {c.keepState(stateName(otherState))}
              </button>
            )}
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
              {c.sharing(info.teacherName)}{" "}
              <Link href="/privacy" className="underline">{c.privacy}</Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

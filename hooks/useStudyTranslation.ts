"use client";

import { useEffect, useState } from "react";
import { membershipsForExam } from "@/lib/classProgress";
import { MEMBERSHIPS_CHANGED } from "@/lib/classMembershipSync";
import { isClassCode, isMemberId } from "@/lib/classes";
import {
  loadStudyTranslation,
  studyLanguages,
  studyLanguageStorageKey,
  type StudyLanguage,
  type TranslationMap,
} from "@/lib/v2/studyTranslations";

// Check once on entry, also covering students who joined before the teacher
// enabled the setting. A shared drill reports to every class for this exam.
function useGuidedSpanish(examId: string, supported: boolean) {
  const [mode, setMode] = useState<{ examId: string; guided: boolean } | null>(null);
  useEffect(() => {
    if (!supported) return;
    let controller: AbortController | undefined;
    const refresh = () => {
      controller?.abort();
      const members = membershipsForExam(examId).filter((m) =>
        m.kind !== "quiz" && isClassCode(m.code) && isMemberId(m.memberId));
      if (!members.length) {
        setMode({ examId, guided: false });
        return;
      }
      setMode(null);
      controller = new AbortController();
      const { signal } = controller;
      const timeout = window.setTimeout(() => {
        controller?.abort();
        setMode({ examId, guided: false });
      }, 4000);
      signal.addEventListener("abort", () => window.clearTimeout(timeout));
      void Promise.all(members.map(async ({ code, memberId }) => {
        try {
          const res = await fetch(`/api/classes/${code}/study`, {
            method: "POST", signal, headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ memberId, examId }),
          });
          return res.ok && (await res.json()).guidedSpanish === true;
        } catch {
          return false;
        }
      })).then((flags) => {
        window.clearTimeout(timeout);
        if (!signal.aborted) setMode({ examId, guided: flags.some(Boolean) });
      });
    };
    refresh();
    window.addEventListener(MEMBERSHIPS_CHANGED, refresh);
    return () => {
      controller?.abort();
      window.removeEventListener(MEMBERSHIPS_CHANGED, refresh);
    };
  }, [examId, supported]);
  return supported ? (mode?.examId === examId ? mode.guided : null) : false;
}

export function useStudyTranslation(examId: string) {
  const language: StudyLanguage | null = studyLanguages(examId)[0] ?? null;
  const guided = useGuidedSpanish(examId, language === "es");
  const [preferred, setPreferred] = useState(false);
  const [shown, setShown] = useState(false);
  const [loaded, setLoaded] = useState<{ examId: string; map: TranslationMap } | null>(null);
  const map = loaded?.examId === examId ? loaded.map : null;
  const [failed, setFailed] = useState(false);
  const on = guided === null ? false : guided ? shown : preferred;

  useEffect(() => {
    if (!language) return;
    try {
      setPreferred(localStorage.getItem(studyLanguageStorageKey(examId)) === language);
    } catch {
      setPreferred(false);
    }
  }, [examId, language]);

  useEffect(() => {
    if (!language || !on || map) return;
    let live = true;
    setFailed(false);
    loadStudyTranslation(examId, language)
      ?.then((m) => { if (live) setLoaded({ examId, map: m }); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [examId, language, on, map]);

  const toggle = () => {
    if (!language || guided === null) return;
    if (guided) return setShown(!shown);
    const next = !preferred;
    setPreferred(next);
    try {
      if (next) localStorage.setItem(studyLanguageStorageKey(examId), language);
      else localStorage.removeItem(studyLanguageStorageKey(examId));
    } catch {
      // Ignore: storage blocked.
    }
  };

  return { language, guided, setShown, on, toggle, map: on ? map : null, loading: on && !map && !failed, failed };
}

"use client";

import { useEffect, useState } from "react";
import {
  loadStudyTranslation,
  studyLanguages,
  studyLanguageStorageKey,
  type StudyLanguage,
  type TranslationMap,
} from "@/lib/v2/studyTranslations";

/**
 * The study-translation switch for one exam's drills: whether it is on
 * (remembered per exam in this browser), and the translations once loaded.
 * `language` is null when the exam has no study translation.
 */
export function useStudyTranslation(examId: string) {
  const language: StudyLanguage | null = studyLanguages(examId)[0] ?? null;
  const [on, setOn] = useState(false);
  const [map, setMap] = useState<TranslationMap | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!language) return;
    try {
      setOn(localStorage.getItem(studyLanguageStorageKey(examId)) === language);
    } catch {
      // Storage blocked: the switch still works for this visit.
    }
  }, [examId, language]);

  useEffect(() => {
    if (!language || !on || map) return;
    let live = true;
    setFailed(false);
    loadStudyTranslation(examId, language)
      ?.then((m) => { if (live) setMap(m); })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [examId, language, on, map]);

  const toggle = () => {
    if (!language) return;
    const next = !on;
    setOn(next);
    try {
      if (next) localStorage.setItem(studyLanguageStorageKey(examId), language);
      else localStorage.removeItem(studyLanguageStorageKey(examId));
    } catch {
      // Ignore: storage blocked.
    }
  };

  return { language, on, toggle, map: on ? map : null, loading: on && !map && !failed, failed };
}

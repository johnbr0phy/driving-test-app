"use client";

import { useTranslation } from "@/contexts/LanguageContext";
import { classBannerCopy } from "@/i18n/classBanner";
import { Users } from "lucide-react";
import { leaveClass } from "@/lib/classProgress";
import { useClassMemberships } from "@/hooks/useClassMemberships";

// On an exam dashboard: which instructor class this person practices for,
// so a student always knows their scores are shared, with a way out.
export function ClassBanner({ examId, className = "" }: { examId: string; className?: string }) {
  const { language, englishLocale } = useTranslation();
  const classes = useClassMemberships().filter((m) => m.examId === examId);
  if (!classes.length) return null;
  const c = classBannerCopy(language, englishLocale);

  return (
    <div className={`space-y-2 ${className}`}>
      {classes.map((m) => (
        <div
          key={m.code}
          className="flex items-start gap-3 rounded-xl border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950 px-4 py-3 text-sm"
        >
          <Users className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-700 dark:text-blue-300" aria-hidden="true" />
          <p className="flex-1 min-w-0 [overflow-wrap:anywhere] text-blue-900 dark:text-blue-100">
            {c.active(<strong>{m.name}</strong>, m.className, m.teacherName)}
          </p>
          <button
            type="button"
            className="text-blue-700 dark:text-blue-300 underline flex-shrink-0"
            aria-label={c.leaveLabel(m.className)}
            onClick={() => {
              if (!window.confirm(c.confirmLeave(m.className, m.teacherName))) return;
              leaveClass(m.code);
            }}
          >
            {c.leave}
          </button>
        </div>
      ))}
    </div>
  );
}

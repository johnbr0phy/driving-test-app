"use client";

import { useEffect, useState } from "react";
import { ExamConfig } from "@/lib/exams";
import { loadStateBank } from "@/lib/stateBankLoader";
import { useExamVariant } from "@/hooks/useExamVariant";
import { SharedExamLoading } from "@/components/exam/useSharedExamRoute";
import { ExamDashboard } from "@/components/exam/ExamDashboard";
import { ExamDrillPage } from "@/components/exam/ExamDrillPage";
import { ExamStatsPage } from "@/components/exam/ExamStatsPage";
import { ExamTestPage } from "@/components/exam/ExamTestPage";
import { ExamResultsPage } from "@/components/exam/ExamResultsPage";
import { ExamTrainingPage } from "@/components/exam/ExamTrainingPage";

export type StateVariantPageKind = "dashboard" | "drill" | "stats" | "test" | "results" | "practice";

/** Pages that read questions. The dashboard, drill and results read saved progress only. */
const NEEDS_BANK: ReadonlySet<StateVariantPageKind> = new Set(["stats", "test", "practice"]);

/**
 * Every app page of a state version (app/<family>/[state]/...): the same
 * pages the shared app/[slug] routes render, for the state named in the URL.
 * The state's bank is its own chunk and loads on demand, like every other
 * exam's (see SharedExamAppPage). Until Dec 2026 each state page imported all
 * of its family's state banks, which grows with every state added.
 */
export function StateVariantPage({ family, kind }: { family: string; kind: StateVariantPageKind }) {
  const exam = useExamVariant(family);
  const needsBank = NEEDS_BANK.has(kind);
  const [loaded, setLoaded] = useState<string | null>(null);

  useEffect(() => {
    if (!needsBank) return;
    let live = true;
    loadStateBank(exam.id).then(() => live && setLoaded(exam.id));
    return () => {
      live = false;
    };
  }, [exam.id, needsBank]);

  if (needsBank && loaded !== exam.id) return <SharedExamLoading v2={false} />;
  return <Page exam={exam} kind={kind} />;
}

function Page({ exam, kind }: { exam: ExamConfig; kind: StateVariantPageKind }) {
  switch (kind) {
    case "dashboard":
      return <ExamDashboard exam={exam} />;
    case "drill":
      return <ExamDrillPage exam={exam} />;
    case "stats":
      return <ExamStatsPage exam={exam} />;
    case "test":
      return <ExamTestPage exam={exam} />;
    case "results":
      return <ExamResultsPage exam={exam} />;
    case "practice":
      return <ExamTrainingPage exam={exam} />;
  }
}

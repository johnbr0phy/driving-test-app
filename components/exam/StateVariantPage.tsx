"use client";

import { ExamConfig } from "@/lib/exams";
import { useExamVariant } from "@/hooks/useExamVariant";
import { SharedExamLoading, useQuestionBank } from "@/components/exam/useSharedExamRoute";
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
 * The state's bank loads on demand, like every other
 * exam's (see SharedExamAppPage). Until Dec 2026 each state page imported all
 * of its family's state banks, which grows with every state added.
 */
export function StateVariantPage({ family, kind }: { family: string; kind: StateVariantPageKind }) {
  const exam = useExamVariant(family);
  const needsBank = NEEDS_BANK.has(kind);
  const { ready, failed } = useQuestionBank(needsBank ? { kind: "v1", exam } : undefined);
  if (!ready) return <SharedExamLoading failed={failed} v2={false} />;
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

/** The national stats routes have no [slug] or [state] parameter. */
export function FamilyStatsPage({ exam }: { exam: ExamConfig }) {
  const { ready, failed } = useQuestionBank({ kind: "v1", exam });
  if (!ready) return <SharedExamLoading failed={failed} v2={false} />;
  return <ExamStatsPage exam={exam} />;
}

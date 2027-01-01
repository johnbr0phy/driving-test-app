"use client";

import { TabError, useAdminFetch } from "@/components/admin/AdminTabParts";
import { ExplanationDiagram } from "@/components/ExplanationDiagram";
import { QuestionImage } from "@/components/QuestionImage";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { QuestionView } from "@/components/v2/QuestionView";
import type { SheetRow } from "@/lib/questionSheet";
import type { WholeQuestion } from "@/lib/server/classQuestions";
import "@/components/v2/v2.css";

// The exact question behind a sheet row, drawn as students see it with the
// key, explanation and the student's pick marked. A practice page cannot be
// linked to instead: it opens on the reader's own next question, not this one.

/** "C) Two-way traffic" is option 2. Undefined when no single option was recorded. */
function pickedIndex(picked: string): number | undefined {
  const i = "ABCDEF".indexOf(/^([A-F])\) /.exec(picked)?.[1] ?? "-");
  return i >= 0 ? i : undefined;
}

export function QuestionDialog({ row, onClose }: { row: SheetRow; onClose: () => void }) {
  const query = new URLSearchParams({ exam: row.examId, question: row.questionId, lang: row.lang });
  const { data, error } = useAdminFetch<WholeQuestion>(`/api/admin/questions?${query}`);
  const q = data?.question;
  const picked = pickedIndex(row.picked);
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogTitle>{row.questionId}</DialogTitle>
        <DialogDescription>
          {row.examName}.{row.picked ? ` Student picked: ${row.picked}.` : ""}
          {row.page ? ` Reported from ${row.page}.` : ""}
        </DialogDescription>
        {error && <TabError message={error} />}
        {!q && !error && <p className="text-sm text-gray-500 dark:text-gray-400">Loading the question.</p>}
        {data && q && (
          <div>
            <div className="mb-3 empty:hidden">
              <QuestionImage questionId={q.id} />
            </div>
            <QuestionView
              question={q}
              stimulus={data.stimulus}
              optionOrder={(q.options ?? []).map((_, i) => i)}
              answer={q.format === "single" && picked !== undefined ? [picked] : q.format === "numeric" ? String(q.numeric?.answers[0] ?? "") : q.correct}
              onAnswer={() => {}}
              reveal
              disabled
              layout="stack"
              compact
            />
            <ExplanationDiagram questionId={q.id} />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

import ar from "@/i18n/sacme1b/ar.json";
import { Question } from "@/types";
import sacme1bQuestions from "@/data/saudi-cme-1b-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CME-1B bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sacme1b: sacme1bQuestions as Question[] }, { sacme1b: { ar } });

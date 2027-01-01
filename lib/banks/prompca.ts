import { Question } from "@/types";
import prompcaQuestions from "@/data/prompca-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Prometheus PCA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ prompca: prompcaQuestions as Question[] });

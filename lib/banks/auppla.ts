import { Question } from "@/types";
import aupplaQuestions from "@/data/casa-ppla-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CASA PPLA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ auppla: aupplaQuestions as Question[] });

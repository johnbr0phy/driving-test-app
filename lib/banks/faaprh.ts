import { Question } from "@/types";
import faaprhQuestions from "@/data/faa-prh-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA PRH bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faaprh: faaprhQuestions as Question[] });

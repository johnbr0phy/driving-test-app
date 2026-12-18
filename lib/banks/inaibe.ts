import { Question } from "@/types";
import inaibeQuestions from "@/data/all-india-bar-examination-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AIBE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ inaibe: inaibeQuestions as Question[] });

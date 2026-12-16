import { Question } from "@/types";
import fdnyc93Questions from "@/data/fdny-c93-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY C-93 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyc93: fdnyc93Questions as Question[] });

import { Question } from "@/types";
import fdnyg82Questions from "@/data/fdny-g82-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY G-82 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyg82: fdnyg82Questions as Question[] });

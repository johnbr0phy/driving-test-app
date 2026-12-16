import { Question } from "@/types";
import fdnyg23Questions from "@/data/fdny-g23-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY G-23 Mobile Cooking bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyg23: fdnyg23Questions as Question[] });

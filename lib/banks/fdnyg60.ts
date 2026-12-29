import { Question } from "@/types";
import fdnyg60Questions from "@/data/fdny-g60-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY G-60 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyg60: fdnyg60Questions as Question[] });

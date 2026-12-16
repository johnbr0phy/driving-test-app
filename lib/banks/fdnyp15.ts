import { Question } from "@/types";
import fdnyp15Questions from "@/data/fdny-p15-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY P-15 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyp15: fdnyp15Questions as Question[] });

import { Question } from "@/types";
import cfal2Questions from "@/data/cfa-level-2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CFA Level 2 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cfal2: cfal2Questions as Question[] });

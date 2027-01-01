import { Question } from "@/types";
import gh100Questions from "@/data/gh100-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The GH-100 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gh100: gh100Questions as Question[] });

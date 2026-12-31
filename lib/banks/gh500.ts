import { Question } from "@/types";
import gh500Questions from "@/data/gh500-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The GH-500 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gh500: gh500Questions as Question[] });

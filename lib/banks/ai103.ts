import { Question } from "@/types";
import ai103Questions from "@/data/ai103-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Microsoft AI-103 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ai103: ai103Questions as Question[] });

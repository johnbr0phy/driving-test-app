import { Question } from "@/types";
import gh200Questions from "@/data/gh200-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The GH-200 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gh200: gh200Questions as Question[] });

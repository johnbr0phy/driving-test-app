import { Question } from "@/types";
import armedguardQuestions from "@/data/armed-guard-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Armed Security Guard bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ armedguard: armedguardQuestions as Question[] });

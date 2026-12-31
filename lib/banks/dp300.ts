import { Question } from "@/types";
import dp300Questions from "@/data/dp300-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The DP-300 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ dp300: dp300Questions as Question[] });

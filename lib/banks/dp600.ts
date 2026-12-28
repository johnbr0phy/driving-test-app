import { Question } from "@/types";
import dp600Questions from "@/data/dp-600-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The DP-600 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ dp600: dp600Questions as Question[] });

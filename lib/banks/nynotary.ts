import { Question } from "@/types";
import nynotaryQuestions from "@/data/new-york-notary-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The New York Notary bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nynotary: nynotaryQuestions as Question[] });

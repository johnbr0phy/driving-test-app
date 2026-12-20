import { Question } from "@/types";
import ccmQuestions from "@/data/certified-case-manager-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CCM bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ccm: ccmQuestions as Question[] });

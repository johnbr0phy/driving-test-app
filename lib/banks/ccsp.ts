import zh from "@/i18n/ccsp/zh.json";
import ja from "@/i18n/ccsp/ja.json";
import de from "@/i18n/ccsp/de.json";
import { Question } from "@/types";
import ccspQuestions from "@/data/ccsp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CCSP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ccsp: ccspQuestions as Question[] }, { ccsp: { ja, de, zh } });

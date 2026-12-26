import ar from "@/i18n/cams/ar.json";
import zh from "@/i18n/cams/zh.json";
import de from "@/i18n/cams/de.json";
import { Question } from "@/types";
import camsQuestions from "@/data/cams-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CAMS bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cams: camsQuestions as Question[] }, { cams: { de, zh, ar } });

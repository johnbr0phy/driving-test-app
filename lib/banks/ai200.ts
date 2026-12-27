import zh from "@/i18n/ai200/zh.json";
import de from "@/i18n/ai200/de.json";
import ko from "@/i18n/ai200/ko.json";
import ja from "@/i18n/ai200/ja.json";
import ar from "@/i18n/ai200/ar.json";
import fr from "@/i18n/ai200/fr.json";
import es from "@/i18n/ai200/es.json";
import { Question } from "@/types";
import ai200Questions from "@/data/ai-200-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AI-200 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ai200: ai200Questions as Question[] }, { ai200: { es, fr, ja, de, ar, zh, ko } });

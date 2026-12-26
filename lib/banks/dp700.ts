import zh from "@/i18n/dp700/zh.json";
import de from "@/i18n/dp700/de.json";
import ko from "@/i18n/dp700/ko.json";
import ja from "@/i18n/dp700/ja.json";
import fr from "@/i18n/dp700/fr.json";
import es from "@/i18n/dp700/es.json";
import { Question } from "@/types";
import dp700Questions from "@/data/dp-700-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The DP-700 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ dp700: dp700Questions as Question[] }, { dp700: { es, fr, ja, de, zh, ko } });

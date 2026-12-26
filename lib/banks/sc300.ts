import zh from "@/i18n/sc300/zh.json";
import de from "@/i18n/sc300/de.json";
import ja from "@/i18n/sc300/ja.json";
import ko from "@/i18n/sc300/ko.json";
import fr from "@/i18n/sc300/fr.json";
import es from "@/i18n/sc300/es.json";
import { Question } from "@/types";
import sc300Questions from "@/data/microsoft-sc-300-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Microsoft SC-300 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sc300: sc300Questions as Question[] }, { sc300: { es, fr, ja, de, zh, ko } });

import zh from "@/i18n/pl300/zh.json";
import de from "@/i18n/pl300/de.json";
import ko from "@/i18n/pl300/ko.json";
import fr from "@/i18n/pl300/fr.json";
import ja from "@/i18n/pl300/ja.json";
import es from "@/i18n/pl300/es.json";
import { Question } from "@/types";
import pl300Questions from "@/data/pl-300-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PL-300 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pl300: pl300Questions as Question[] }, { pl300: { es, fr, ja, de, zh, ko } });

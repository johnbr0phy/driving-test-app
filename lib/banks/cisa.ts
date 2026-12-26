import zh from "@/i18n/cisa/zh.json";
import ja from "@/i18n/cisa/ja.json";
import ko from "@/i18n/cisa/ko.json";
import es from "@/i18n/cisa/es.json";
import de from "@/i18n/cisa/de.json";
import fr from "@/i18n/cisa/fr.json";
import { Question } from "@/types";
import cisaQuestions from "@/data/cisa-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ISACA CISA bank. Imported for its side effect by this exam's app pages only, so no other
// exam's pages bundle it.
registerExamBanks({ cisa: cisaQuestions as Question[] }, { cisa: { es, de, ja, zh, ko, fr } });

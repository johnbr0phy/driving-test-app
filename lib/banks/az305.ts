import zh from "@/i18n/az305/zh.json";
import de from "@/i18n/az305/de.json";
import ja from "@/i18n/az305/ja.json";
import ko from "@/i18n/az305/ko.json";
import fr from "@/i18n/az305/fr.json";
import es from "@/i18n/az305/es.json";
import { Question } from "@/types";
import az305Questions from "@/data/az-305-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AZ-305 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ az305: az305Questions as Question[] }, { az305: { es, fr, ja, de, zh, ko } });

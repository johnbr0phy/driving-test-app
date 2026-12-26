import ko from "@/i18n/caab/ko.json";
import ar from "@/i18n/caab/ar.json";
import fr from "@/i18n/caab/fr.json";
import es from "@/i18n/caab/es.json";
import de from "@/i18n/caab/de.json";
import { Question } from "@/types";
import caabQuestions from "@/data/alberta-class-7-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Alberta Class 7 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caab: caabQuestions as Question[] }, { caab: { de, es, fr, ar, ko } });

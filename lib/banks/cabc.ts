import zh from "@/i18n/cabc/zh.json";
import ar from "@/i18n/cabc/ar.json";
import fr from "@/i18n/cabc/fr.json";
import es from "@/i18n/cabc/es.json";
import { Question } from "@/types";
import cabcQuestions from "@/data/icbc-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ICBC knowledge test bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cabc: cabcQuestions as Question[] }, { cabc: { es, fr, ar, zh } });

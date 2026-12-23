import es from "@/i18n/abo/es.json";
import { Question } from "@/types";
import aboQuestions from "@/data/abo-optician-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ABO Optician bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ abo: aboQuestions as Question[] }, { abo: { es } });

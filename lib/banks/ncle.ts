import es from "@/i18n/ncle/es.json";
import { Question } from "@/types";
import ncleQuestions from "@/data/ncle-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NCLE Basic bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ncle: ncleQuestions as Question[] }, { ncle: { es } });

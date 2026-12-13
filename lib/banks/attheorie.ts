import { Question } from "@/types";
import attheorieQuestions from "@/data/attheorie-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Führerschein-Theorie AT bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ attheorie: attheorieQuestions as Question[] });

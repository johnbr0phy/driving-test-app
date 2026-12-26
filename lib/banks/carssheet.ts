import fr from "@/i18n/carssheet/fr.json";
import { Question } from "@/types";
import carssheetQuestions from "@/data/red-seal-sheet-metal-worker-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Red Seal Sheet Metal Worker bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ carssheet: carssheetQuestions as Question[] }, { carssheet: { fr } });

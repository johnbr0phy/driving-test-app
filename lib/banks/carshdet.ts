import fr from "@/i18n/carshdet/fr.json";
import { Question } from "@/types";
import carshdetQuestions from "@/data/carshdet-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Red Seal Heavy Duty Equipment bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ carshdet: carshdetQuestions as Question[] }, { carshdet: { fr } });

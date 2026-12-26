import fr from "@/i18n/cacire/fr.json";
import { Question } from "@/types";
import cacireQuestions from "@/data/cacire-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIRO CIRE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cacire: cacireQuestions as Question[] }, { cacire: { fr } });

import fr from "@/i18n/camccqe/fr.json";
import { Question } from "@/types";
import camccqeQuestions from "@/data/mccqe-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The MCCQE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ camccqe: camccqeQuestions as Question[] }, { camccqe: { fr } });

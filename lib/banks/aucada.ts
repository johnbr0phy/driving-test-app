import { Question } from "@/types";
import aucadaQuestions from "@/data/casa-cada-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CASA CADA Aerodynamics bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ aucada: aucadaQuestions as Question[] });

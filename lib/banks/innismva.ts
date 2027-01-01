import { Question } from "@/types";
import innismvaQuestions from "@/data/innismva-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NISM Series V-A bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ innismva: innismvaQuestions as Question[] });

import { Question } from "@/types";
import flpersonalQuestions from "@/data/flpersonal-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FL 20-44 Personal Lines bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ flpersonal: flpersonalQuestions as Question[] });

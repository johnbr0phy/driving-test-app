import { Question } from "@/types";
import vicboatQuestions from "@/data/vicboat-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Victoria Marine Licence bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ vicboat: vicboatQuestions as Question[] });

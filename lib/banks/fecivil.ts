import { Question } from "@/types";
import fecivilQuestions from "@/data/fe-civil-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FE Civil bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fecivil: fecivilQuestions as Question[] });

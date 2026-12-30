import { Question } from "@/types";
import ukmottQuestions from "@/data/ukmott-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The MOT Group B bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukmott: ukmottQuestions as Question[] });

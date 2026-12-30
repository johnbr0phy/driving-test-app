import { Question } from "@/types";
import feotherQuestions from "@/data/fe-other-disciplines-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FE Other Disciplines bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ feother: feotherQuestions as Question[] });

import { Question } from "@/types";
import patentbarQuestions from "@/data/patent-bar-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Patent Bar bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ patentbar: patentbarQuestions as Question[] });

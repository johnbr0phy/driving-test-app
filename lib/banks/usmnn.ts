import { Question } from "@/types";
import usmnnQuestions from "@/data/us-mnn-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Maternal Newborn bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ usmnn: usmnnQuestions as Question[] });

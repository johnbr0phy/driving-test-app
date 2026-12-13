import { Question } from "@/types";
import ardmsabdQuestions from "@/data/ardms-abdomen-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ARDMS Abdomen bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ardmsabd: ardmsabdQuestions as Question[] });

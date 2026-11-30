import { Question } from "@/types";
import sphrQuestions from "@/data/sphr-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The SPHR bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sphr: sphrQuestions as Question[] });

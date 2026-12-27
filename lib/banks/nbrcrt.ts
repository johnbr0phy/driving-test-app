import { Question } from "@/types";
import nbrcrtQuestions from "@/data/nbrc-rt-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NBRC Respiratory Therapy bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nbrcrt: nbrcrtQuestions as Question[] });

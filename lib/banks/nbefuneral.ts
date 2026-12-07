import { Question } from "@/types";
import nbefuneralQuestions from "@/data/nbe-funeral-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NBE Funeral Service bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nbefuneral: nbefuneralQuestions as Question[] });

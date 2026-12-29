import { Question } from "@/types";
import ieadiQuestions from "@/data/ireland-adi-stage-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland ADI Stage 1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ieadi: ieadiQuestions as Question[] });

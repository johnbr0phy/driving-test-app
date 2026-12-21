import { Question } from "@/types";
import faaatpQuestions from "@/data/faa-airline-transport-pilot-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA ATP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faaatp: faaatpQuestions as Question[] });

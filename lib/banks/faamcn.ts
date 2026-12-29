import { Question } from "@/types";
import faamcnQuestions from "@/data/faa-mcn-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA MCN bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faamcn: faamcnQuestions as Question[] });

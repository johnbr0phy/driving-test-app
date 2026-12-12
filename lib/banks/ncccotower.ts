import { Question } from "@/types";
import ncccotowerQuestions from "@/data/nccco-tower-crane-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CCO Tower Crane Operator bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ncccotower: ncccotowerQuestions as Question[] });

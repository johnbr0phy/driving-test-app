import { Question } from "@/types";
import ncccooverheadQuestions from "@/data/nccco-overhead-crane-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CCO Overhead Crane Operator bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ncccooverhead: ncccooverheadQuestions as Question[] });

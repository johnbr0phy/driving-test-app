import { Question } from "@/types";
import arepcmQuestions from "@/data/are-practice-management-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ARE Practice Management bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ arepcm: arepcmQuestions as Question[] });

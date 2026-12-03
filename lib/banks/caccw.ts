import { Question } from "@/types";
import caccwQuestions from "@/data/california-ccw-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The California CCW bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caccw: caccwQuestions as Question[] });

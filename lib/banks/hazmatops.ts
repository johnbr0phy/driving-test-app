import { Question } from "@/types";
import hazmatopsQuestions from "@/data/hazmat-operations-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PA HazMat Operations bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ hazmatops: hazmatopsQuestions as Question[] });

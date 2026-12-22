import { Question } from "@/types";
import huvadaszQuestions from "@/data/hu-vadaszvizsga-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Vadászvizsga bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ huvadasz: huvadaszQuestions as Question[] });

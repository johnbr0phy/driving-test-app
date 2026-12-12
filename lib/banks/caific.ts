import { Question } from "@/types";
import caificQuestions from "@/data/canadian-investment-funds-course-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIFC Exam bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caific: caificQuestions as Question[] });

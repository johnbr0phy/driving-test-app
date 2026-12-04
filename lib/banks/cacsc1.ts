import { Question } from "@/types";
import cacsc1Questions from "@/data/canadian-securities-course-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CSC Exam 1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cacsc1: cacsc1Questions as Question[] });

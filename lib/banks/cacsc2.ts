import { Question } from "@/types";
import cacsc2Questions from "@/data/canadian-securities-course-2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CSC Exam 2 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cacsc2: cacsc2Questions as Question[] });

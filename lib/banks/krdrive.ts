import { Question } from "@/types";
import krdriveQuestions from "@/data/kr-class2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The 2종 보통 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ krdrive: krdriveQuestions as Question[] });

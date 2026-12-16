import { Question } from "@/types";
import waterdistQuestions from "@/data/waterdist-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Water Distribution I bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ waterdist: waterdistQuestions as Question[] });

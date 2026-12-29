import { Question } from "@/types";
import arrtnmtQuestions from "@/data/arrt-nuclear-medicine-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ARRT Nuclear Medicine bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ arrtnmt: arrtnmtQuestions as Question[] });

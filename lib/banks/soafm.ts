import { Question } from "@/types";
import soafmQuestions from "@/data/soa-exam-fm-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The SOA Exam FM bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ soafm: soafmQuestions as Question[] });

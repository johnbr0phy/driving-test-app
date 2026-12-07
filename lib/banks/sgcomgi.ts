import { Question } from "@/types";
import sgcomgiQuestions from "@/data/sgcomgi-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Singapore ComGI bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sgcomgi: sgcomgiQuestions as Question[] });

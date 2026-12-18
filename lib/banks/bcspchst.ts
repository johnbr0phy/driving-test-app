import { Question } from "@/types";
import bcspchstQuestions from "@/data/construction-health-safety-technician-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CHST bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ bcspchst: bcspchstQuestions as Question[] });

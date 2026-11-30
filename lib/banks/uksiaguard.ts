import { Question } from "@/types";
import uksiaguardQuestions from "@/data/sia-security-officer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The SIA Security Officer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uksiaguard: uksiaguardQuestions as Question[] });

import { Question } from "@/types";
import cppQuestions from "@/data/cpp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CPP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cpp: cppQuestions as Question[] });

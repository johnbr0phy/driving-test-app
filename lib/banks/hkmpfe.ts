import { Question } from "@/types";
import hkmpfeQuestions from "@/data/hong-kong-mpf-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The MPF Schemes bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ hkmpfe: hkmpfeQuestions as Question[] });

import { Question } from "@/types";
import nolvQuestions from "@/data/loyveeksamen-varebil-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Varebilløyve bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nolv: nolvQuestions as Question[] });

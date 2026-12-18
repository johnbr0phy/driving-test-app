import { Question } from "@/types";
import noldQuestions from "@/data/loyveeksamen-drosje-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Drosjeløyve bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nold: noldQuestions as Question[] });

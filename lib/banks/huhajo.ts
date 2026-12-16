import { Question } from "@/types";
import huhajoQuestions from "@/data/huhajo-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Hajózási szabályzat bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ huhajo: huhajoQuestions as Question[] });

import { Question } from "@/types";
import fechemQuestions from "@/data/fe-chemical-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FE Chemical bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fechem: fechemQuestions as Question[] });

import { Question } from "@/types";
import pechemQuestions from "@/data/pe-chemical-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Chemical bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pechem: pechemQuestions as Question[] });

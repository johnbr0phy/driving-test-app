import { Question } from "@/types";
import ukpplhplQuestions from "@/data/uk-ppl-human-performance-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL Human Performance bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpplhpl: ukpplhplQuestions as Question[] });

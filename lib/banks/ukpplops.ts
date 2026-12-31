import { Question } from "@/types";
import ukpplopsQuestions from "@/data/uk-ppl-operational-procedures-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL 070 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpplops: ukpplopsQuestions as Question[] });

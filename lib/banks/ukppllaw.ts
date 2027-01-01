import { Question } from "@/types";
import ukppllawQuestions from "@/data/uk-ppl-air-law-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL 010 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukppllaw: ukppllawQuestions as Question[] });

import { Question } from "@/types";
import ukpplmetQuestions from "@/data/uk-ppl-meteorology-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL Meteorology bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpplmet: ukpplmetQuestions as Question[] });

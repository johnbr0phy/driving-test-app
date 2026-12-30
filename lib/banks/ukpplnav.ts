import { Question } from "@/types";
import ukpplnavQuestions from "@/data/uk-ppl-navigation-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL Navigation bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpplnav: ukpplnavQuestions as Question[] });

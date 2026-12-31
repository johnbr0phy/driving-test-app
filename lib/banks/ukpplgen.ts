import { Question } from "@/types";
import ukpplgenQuestions from "@/data/uk-ppl-aircraft-general-knowledge-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL 020 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpplgen: ukpplgenQuestions as Question[] });

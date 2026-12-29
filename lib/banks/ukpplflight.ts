import { Question } from "@/types";
import ukpplflightQuestions from "@/data/uk-ppl-principles-of-flight-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL 081 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpplflight: ukpplflightQuestions as Question[] });

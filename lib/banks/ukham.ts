import { Question } from "@/types";
import ukhamQuestions from "@/data/uk-amateur-radio-foundation-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK Radio Foundation bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukham: ukhamQuestions as Question[] });

import { Question } from "@/types";
import ukefawQuestions from "@/data/emergency-first-aid-at-work-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Emergency First Aid at Work bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukefaw: ukefawQuestions as Question[] });

import { Question } from "@/types";
import ihsileQuestions from "@/data/ihs-ile-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Hearing Aid Specialist ILE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ihsile: ihsileQuestions as Question[] });

import { Question } from "@/types";
import njcarryQuestions from "@/data/new-jersey-carry-permit-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NJ Permit to Carry bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ njcarry: njcarryQuestions as Question[] });

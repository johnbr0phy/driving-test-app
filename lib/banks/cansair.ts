import { Question } from "@/types";
import cansairQuestions from "@/data/cansair-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Nova Scotia Air Brake bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cansair: cansairQuestions as Question[] });

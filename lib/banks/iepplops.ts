import { Question } from "@/types";
import iepplopsQuestions from "@/data/ireland-ppl-operational-procedures-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Operational Procedures bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplops: iepplopsQuestions as Question[] });

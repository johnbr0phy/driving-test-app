import { Question } from "@/types";
import iepplflightQuestions from "@/data/ireland-ppl-principles-of-flight-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Principles of Flight bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplflight: iepplflightQuestions as Question[] });

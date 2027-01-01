import { Question } from "@/types";
import iepplhumQuestions from "@/data/ireland-ppl-human-performance-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Human Performance bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplhum: iepplhumQuestions as Question[] });

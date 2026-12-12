import { Question } from "@/types";
import amccatQuestions from "@/data/amc-mcq-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AMC MCQ bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ amccat: amccatQuestions as Question[] });

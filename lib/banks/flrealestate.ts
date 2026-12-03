import { Question } from "@/types";
import flrealestateQuestions from "@/data/florida-real-estate-sales-associate-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Florida Real Estate bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ flrealestate: flrealestateQuestions as Question[] });

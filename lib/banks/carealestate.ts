import { Question } from "@/types";
import carealestateQuestions from "@/data/california-real-estate-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The California Real Estate bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ carealestate: carealestateQuestions as Question[] });

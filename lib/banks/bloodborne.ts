import { Question } from "@/types";
import bloodborneQuestions from "@/data/bloodborne-pathogens-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Bloodborne Pathogens bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ bloodborne: bloodborneQuestions as Question[] });

import { Question } from "@/types";
import carssteamQuestions from "@/data/red-seal-steamfitter-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Red Seal Steamfitter bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ carssteam: carssteamQuestions as Question[] });

import { Question } from "@/types";
import canotaryQuestions from "@/data/california-notary-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The California Notary bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ canotary: canotaryQuestions as Question[] });

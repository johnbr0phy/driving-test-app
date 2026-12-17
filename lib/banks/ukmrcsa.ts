import { Question } from "@/types";
import ukmrcsaQuestions from "@/data/surgical-membership-part-a-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Surgical Part A bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukmrcsa: ukmrcsaQuestions as Question[] });

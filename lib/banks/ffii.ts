import { Question } from "@/types";
import ffiiQuestions from "@/data/firefighter-2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Firefighter II bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ffii: ffiiQuestions as Question[] });

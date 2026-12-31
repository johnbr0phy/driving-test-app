import { Question } from "@/types";
import uswhnpQuestions from "@/data/us-whnp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Women's Health NP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uswhnp: uswhnpQuestions as Question[] });

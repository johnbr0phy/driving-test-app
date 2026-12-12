import { Question } from "@/types";
import usmle1Questions from "@/data/usmle-step-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The USMLE Step 1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ usmle1: usmle1Questions as Question[] });

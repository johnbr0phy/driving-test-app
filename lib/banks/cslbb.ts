import { Question } from "@/types";
import cslbbQuestions from "@/data/cslbb-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CSLB General Building (B) bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cslbb: cslbbQuestions as Question[] });

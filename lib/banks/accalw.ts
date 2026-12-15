import { Question } from "@/types";
import accalwQuestions from "@/data/acca-lw-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ACCA LW bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ accalw: accalwQuestions as Question[] });

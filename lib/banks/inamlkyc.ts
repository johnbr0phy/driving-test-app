import { Question } from "@/types";
import inamlkycQuestions from "@/data/inamlkyc-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IIBF AML/KYC bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ inamlkyc: inamlkycQuestions as Question[] });

import { Question } from "@/types";
import auopraQuestions from "@/data/opra-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The OPRA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ auopra: auopraQuestions as Question[] });

import { Question } from "@/types";
import ciilm1Questions from "@/data/cii-lm1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CII LM1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ciilm1: ciilm1Questions as Question[] });

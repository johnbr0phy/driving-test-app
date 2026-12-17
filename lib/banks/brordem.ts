import { Question } from "@/types";
import brordemQuestions from "@/data/oab-primeira-fase-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The OAB 1ª fase bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ brordem: brordemQuestions as Question[] });

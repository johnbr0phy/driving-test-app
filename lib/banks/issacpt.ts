import { Question } from "@/types";
import issacptQuestions from "@/data/issa-cpt-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ISSA CPT bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ issacpt: issacptQuestions as Question[] });

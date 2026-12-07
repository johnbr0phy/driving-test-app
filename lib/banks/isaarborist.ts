import { Question } from "@/types";
import isaarboristQuestions from "@/data/isa-certified-arborist-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ISA Certified Arborist bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ isaarborist: isaarboristQuestions as Question[] });

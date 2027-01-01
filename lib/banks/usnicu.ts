import { Question } from "@/types";
import usnicuQuestions from "@/data/us-nicu-nursing-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NICU Nursing bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ usnicu: usnicuQuestions as Question[] });

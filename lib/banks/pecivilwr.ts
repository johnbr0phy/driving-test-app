import { Question } from "@/types";
import pecivilwrQuestions from "@/data/pe-civil-water-resources-environmental-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Water Resources bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pecivilwr: pecivilwrQuestions as Question[] });

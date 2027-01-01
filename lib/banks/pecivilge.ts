import { Question } from "@/types";
import pecivilgeQuestions from "@/data/pe-civil-geotechnical-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Geotechnical bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pecivilge: pecivilgeQuestions as Question[] });

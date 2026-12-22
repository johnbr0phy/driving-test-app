import { Question } from "@/types";
import faacfiiQuestions from "@/data/faa-flight-instructor-instrument-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA CFII bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faacfii: faacfiiQuestions as Question[] });

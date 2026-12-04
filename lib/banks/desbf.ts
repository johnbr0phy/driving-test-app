import { Question } from "@/types";
import desbfQuestions from "@/data/de-sportbootfuehrerschein-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Sportbootführerschein bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ desbf: desbfQuestions as Question[] });

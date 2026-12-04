import { Question } from "@/types";
import rydayskipQuestions from "@/data/rya-day-skipper-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The RYA Day Skipper bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ rydayskip: rydayskipQuestions as Question[] });

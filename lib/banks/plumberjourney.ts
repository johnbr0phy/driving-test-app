import { Question } from "@/types";
import plumberjourneyQuestions from "@/data/journeyman-plumber-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The plumberjourney bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ plumberjourney: plumberjourneyQuestions as Question[] });

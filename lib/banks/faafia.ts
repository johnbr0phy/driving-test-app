import { Question } from "@/types";
import faafiaQuestions from "@/data/faa-flight-instructor-airplane-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA FIA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faafia: faafiaQuestions as Question[] });

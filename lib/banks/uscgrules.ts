import { Question } from "@/types";
import uscgrulesQuestions from "@/data/uscg-rules-of-the-road-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The USCG Rules of the Road bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uscgrules: uscgrulesQuestions as Question[] });

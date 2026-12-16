import { Question } from "@/types";
import ftceprofQuestions from "@/data/ftce-professional-education-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FTCE Professional Education bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ftceprof: ftceprofQuestions as Question[] });

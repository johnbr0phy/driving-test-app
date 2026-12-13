import { Question } from "@/types";
import publicadjusterQuestions from "@/data/public-adjuster-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Public Adjuster bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ publicadjuster: publicadjusterQuestions as Question[] });

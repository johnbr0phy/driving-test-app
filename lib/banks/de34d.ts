import { Question } from "@/types";
import de34dQuestions from "@/data/ihk-34d-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IHK § 34d bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ de34d: de34dQuestions as Question[] });

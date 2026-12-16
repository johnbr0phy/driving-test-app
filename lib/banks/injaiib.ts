import { Question } from "@/types";
import injaiibQuestions from "@/data/jaiib-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The JAIIB bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ injaiib: injaiibQuestions as Question[] });

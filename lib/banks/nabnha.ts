import { Question } from "@/types";
import nabnhaQuestions from "@/data/nab-nha-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NAB NHA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nabnha: nabnhaQuestions as Question[] });

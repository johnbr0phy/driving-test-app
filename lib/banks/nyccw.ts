import { Question } from "@/types";
import nyccwQuestions from "@/data/new-york-concealed-carry-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NY Concealed Carry bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nyccw: nyccwQuestions as Question[] });

import { Question } from "@/types";
import arrtmammoQuestions from "@/data/arrt-mammography-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ARRT Mammography bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ arrtmammo: arrtmammoQuestions as Question[] });

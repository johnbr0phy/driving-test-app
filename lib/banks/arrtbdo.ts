import { Question } from "@/types";
import arrtbdoQuestions from "@/data/arrt-bdo-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ARRT BDO bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ arrtbdo: arrtbdoQuestions as Question[] });

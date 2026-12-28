import { Question } from "@/types";
import calcswleQuestions from "@/data/ca-lcsw-law-ethics-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The LCSW Law and Ethics bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ calcswle: calcswleQuestions as Question[] });

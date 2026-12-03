import { Question } from "@/types";
import ilcclQuestions from "@/data/illinois-ccl-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Illinois Concealed Carry bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ilccl: ilcclQuestions as Question[] });

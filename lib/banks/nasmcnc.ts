import { Question } from "@/types";
import nasmcncQuestions from "@/data/nasm-cnc-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NASM CNC bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nasmcnc: nasmcncQuestions as Question[] });

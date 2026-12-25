import { Question } from "@/types";
import abrcoreQuestions from "@/data/abr-core-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ABR Core bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ abrcore: abrcoreQuestions as Question[] });

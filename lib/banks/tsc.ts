import { Question } from "@/types";
import tscQuestions from "@/data/ts-c-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NCCT TS-C bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ tsc: tscQuestions as Question[] });

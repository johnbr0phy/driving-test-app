import { Question } from "@/types";
import nccercoreQuestions from "@/data/nccer-core-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NCCER Core bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nccercore: nccercoreQuestions as Question[] });

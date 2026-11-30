import { Question } from "@/types";
import cotaQuestions from "@/data/cota-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NBCOT COTA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cota: cotaQuestions as Question[] });

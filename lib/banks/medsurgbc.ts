import { Question } from "@/types";
import medsurgbcQuestions from "@/data/medsurgbc-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ANCC MEDSURG-BC bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ medsurgbc: medsurgbcQuestions as Question[] });

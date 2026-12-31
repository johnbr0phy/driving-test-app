import { Question } from "@/types";
import indraQuestions from "@/data/indra-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IIBF DRA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ indra: indraQuestions as Question[] });

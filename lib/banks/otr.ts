import { Question } from "@/types";
import otrQuestions from "@/data/otr-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NBCOT OTR bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ otr: otrQuestions as Question[] });

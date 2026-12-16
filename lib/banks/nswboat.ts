import { Question } from "@/types";
import nswboatQuestions from "@/data/nswboat-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NSW Boat Licence bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nswboat: nswboatQuestions as Question[] });

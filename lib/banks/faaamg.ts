import { Question } from "@/types";
import faaamgQuestions from "@/data/faaamg-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FAA Mechanic General bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ faaamg: faaamgQuestions as Question[] });

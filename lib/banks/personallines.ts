import { Question } from "@/types";
import personallinesQuestions from "@/data/personal-lines-insurance-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Personal Lines Insurance bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ personallines: personallinesQuestions as Question[] });

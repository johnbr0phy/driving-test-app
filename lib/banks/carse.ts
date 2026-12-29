import { Question } from "@/types";
import carseQuestions from "@/data/ciro-rse-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIRO RSE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ carse: carseQuestions as Question[] });

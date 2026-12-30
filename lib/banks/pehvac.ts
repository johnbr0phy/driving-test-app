import { Question } from "@/types";
import pehvacQuestions from "@/data/pehvac-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Mechanical HVAC bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pehvac: pehvacQuestions as Question[] });

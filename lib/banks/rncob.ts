import { Question } from "@/types";
import rncobQuestions from "@/data/rnc-ob-inpatient-obstetric-nursing-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The RNC-OB Inpatient Obstetric Nursing bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ rncob: rncobQuestions as Question[] });

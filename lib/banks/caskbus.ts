import { Question } from "@/types";
import caskbusQuestions from "@/data/saskatchewan-school-bus-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Saskatchewan School Bus S bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caskbus: caskbusQuestions as Question[] });

import { Question } from "@/types";
import autrafficQuestions from "@/data/au-traffic-controller-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Traffic Controller (QLD) bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ autraffic: autrafficQuestions as Question[] });

import { Question } from "@/types";
import iepplperfQuestions from "@/data/ireland-ppl-flight-planning-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Performance bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplperf: iepplperfQuestions as Question[] });

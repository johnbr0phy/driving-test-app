import { Question } from "@/types";
import ukpplperfQuestions from "@/data/uk-ppl-flight-performance-and-planning-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The UK PPL Flight Performance and Planning bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpplperf: ukpplperfQuestions as Question[] });

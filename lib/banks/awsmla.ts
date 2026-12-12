import { Question } from "@/types";
import awsmlaQuestions from "@/data/aws-machine-learning-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AWS ML Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ awsmla: awsmlaQuestions as Question[] });

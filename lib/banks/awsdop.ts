import { Question } from "@/types";
import awsdopQuestions from "@/data/aws-devops-engineer-professional-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AWS DevOps Professional bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ awsdop: awsdopQuestions as Question[] });

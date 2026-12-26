import zh from "@/i18n/awsdea/zh.json";
import { Question } from "@/types";
import awsdeaQuestions from "@/data/aws-data-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AWS Data Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ awsdea: awsdeaQuestions as Question[] }, { awsdea: { zh } });

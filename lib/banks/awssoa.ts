import ko from "@/i18n/awssoa/ko.json";
import ja from "@/i18n/awssoa/ja.json";
import { Question } from "@/types";
import awssoaQuestions from "@/data/aws-cloudops-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AWS CloudOps Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ awssoa: awssoaQuestions as Question[] }, { awssoa: { ja, ko } });

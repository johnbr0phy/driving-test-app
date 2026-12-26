import ja from "@/i18n/awsscs/ja.json";
import ko from "@/i18n/awsscs/ko.json";
import { Question } from "@/types";
import awsscsQuestions from "@/data/aws-security-specialty-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AWS Security Specialty bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ awsscs: awsscsQuestions as Question[] }, { awsscs: { ja, ko } });

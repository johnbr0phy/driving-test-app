import { Question } from "@/types";
import fortianalyzerQuestions from "@/data/fortianalyzer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FortiAnalyzer Analyst bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fortianalyzer: fortianalyzerQuestions as Question[] });

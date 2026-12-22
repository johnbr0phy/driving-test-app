import { Question } from "@/types";
import soapQuestions from "@/data/soa-exam-p-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The SOA Exam P bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ soap: soapQuestions as Question[] });

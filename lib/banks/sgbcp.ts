import { Question } from "@/types";
import sgbcpQuestions from "@/data/sgbcp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Singapore BCP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sgbcp: sgbcpQuestions as Question[] });

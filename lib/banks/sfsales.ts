import { Question } from "@/types";
import sfsalesQuestions from "@/data/salesforce-sales-consultant-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Agentforce Sales Consultant bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sfsales: sfsalesQuestions as Question[] });

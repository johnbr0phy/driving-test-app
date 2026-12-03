import { Question } from "@/types";
import txrealestateQuestions from "@/data/texas-real-estate-sales-agent-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Texas Real Estate bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ txrealestate: txrealestateQuestions as Question[] });

import { Question } from "@/types";
import carecoQuestions from "@/data/ontario-real-estate-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ontario Real Estate Salesperson bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ careco: carecoQuestions as Question[] });

import { Question } from "@/types";
import nalacpQuestions from "@/data/nala-certified-paralegal-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NALA Certified Paralegal bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nalacp: nalacpQuestions as Question[] });

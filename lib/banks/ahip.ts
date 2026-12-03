import { Question } from "@/types";
import ahipQuestions from "@/data/ahip-medicare-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AHIP Medicare bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ahip: ahipQuestions as Question[] });

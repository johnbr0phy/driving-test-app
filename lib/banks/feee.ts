import { Question } from "@/types";
import feeeQuestions from "@/data/fe-electrical-computer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FE Electrical bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ feee: feeeQuestions as Question[] });

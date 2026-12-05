import { Question } from "@/types";
import auasbestosQuestions from "@/data/asbestos-awareness-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Asbestos Awareness bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ auasbestos: auasbestosQuestions as Question[] });

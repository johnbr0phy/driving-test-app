import { Question } from "@/types";
import arrtthrQuestions from "@/data/arrt-radiation-therapy-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ARRT Radiation Therapy bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ arrtthr: arrtthrQuestions as Question[] });

import { Question } from "@/types";
import mpreQuestions from "@/data/mpre-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The MPRE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ mpre: mpreQuestions as Question[] });

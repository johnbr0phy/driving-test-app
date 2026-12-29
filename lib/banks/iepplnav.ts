import { Question } from "@/types";
import iepplnavQuestions from "@/data/ireland-ppl-navigation-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Navigation bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplnav: iepplnavQuestions as Question[] });

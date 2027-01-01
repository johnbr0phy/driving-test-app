import { Question } from "@/types";
import iepplcomQuestions from "@/data/ireland-ppl-communications-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Communications bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplcom: iepplcomQuestions as Question[] });

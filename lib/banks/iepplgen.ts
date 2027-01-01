import { Question } from "@/types";
import iepplgenQuestions from "@/data/ireland-ppl-aircraft-general-knowledge-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Aircraft General Knowledge bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplgen: iepplgenQuestions as Question[] });

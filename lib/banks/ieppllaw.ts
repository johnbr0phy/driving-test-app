import { Question } from "@/types";
import ieppllawQuestions from "@/data/ireland-ppl-air-law-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Air Law bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ieppllaw: ieppllawQuestions as Question[] });

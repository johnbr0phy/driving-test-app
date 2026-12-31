import { Question } from "@/types";
import iepplmetQuestions from "@/data/ireland-ppl-meteorology-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ireland PPL Meteorology bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ iepplmet: iepplmetQuestions as Question[] });

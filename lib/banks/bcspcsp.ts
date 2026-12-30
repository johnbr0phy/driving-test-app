import { Question } from "@/types";
import bcspcspQuestions from "@/data/bcspcsp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The BCSP CSP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ bcspcsp: bcspcspQuestions as Question[] });

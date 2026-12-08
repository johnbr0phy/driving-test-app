import { Question } from "@/types";
import nodrosjeQuestions from "@/data/norway-taxi-driver-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Drosjeprøven bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nodrosje: nodrosjeQuestions as Question[] });

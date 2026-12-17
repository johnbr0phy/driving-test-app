import { Question } from "@/types";
import nlwftspQuestions from "@/data/wft-schadeverzekeringen-particulier-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Wft Schade particulier bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nlwftsp: nlwftspQuestions as Question[] });

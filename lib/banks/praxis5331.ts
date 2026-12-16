import { Question } from "@/types";
import praxis5331Questions from "@/data/speech-language-pathology-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Praxis SLP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ praxis5331: praxis5331Questions as Question[] });

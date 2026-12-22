import { Question } from "@/types";
import praxis5165Questions from "@/data/praxis-mathematics-5165-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Praxis Math 5165 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ praxis5165: praxis5165Questions as Question[] });

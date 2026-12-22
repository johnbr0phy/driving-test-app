import { Question } from "@/types";
import praxis5205Questions from "@/data/praxis5205-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Praxis 5205 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ praxis5205: praxis5205Questions as Question[] });

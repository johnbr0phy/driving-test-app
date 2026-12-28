import { Question } from "@/types";
import sc401Questions from "@/data/sc-401-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The SC-401 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sc401: sc401Questions as Question[] });

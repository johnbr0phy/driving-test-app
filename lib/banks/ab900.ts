import { Question } from "@/types";
import ab900Questions from "@/data/ab900-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AB-900 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ab900: ab900Questions as Question[] });

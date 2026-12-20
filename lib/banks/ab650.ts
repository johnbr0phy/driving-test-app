import { Question } from "@/types";
import ab650Questions from "@/data/ab-650-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Microsoft AB-650 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ab650: ab650Questions as Question[] });

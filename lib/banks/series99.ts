import { Question } from "@/types";
import series99Questions from "@/data/series99-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Series 99 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ series99: series99Questions as Question[] });

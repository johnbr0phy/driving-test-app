import { Question } from "@/types";
import series57Questions from "@/data/series57-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Series 57 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ series57: series57Questions as Question[] });

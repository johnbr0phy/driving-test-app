import { Question } from "@/types";
import series79Questions from "@/data/series-79-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Series 79 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ series79: series79Questions as Question[] });

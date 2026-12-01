import { Question } from "@/types";
import series3Questions from "@/data/series-3-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Series 3 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ series3: series3Questions as Question[] });

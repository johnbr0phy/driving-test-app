import { Question } from "@/types";
import series26Questions from "@/data/series26-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Series 26 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ series26: series26Questions as Question[] });

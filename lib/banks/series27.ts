import { Question } from "@/types";
import series27Questions from "@/data/series27-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Series 27 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ series27: series27Questions as Question[] });

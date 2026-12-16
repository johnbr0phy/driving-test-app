import { Question } from "@/types";
import casktrailerQuestions from "@/data/saskatchewan-heavy-trailer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Saskatchewan Heavy Trailer G bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ casktrailer: casktrailerQuestions as Question[] });

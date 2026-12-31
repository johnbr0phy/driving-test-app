import { Question } from "@/types";
import feindQuestions from "@/data/fe-industrial-and-systems-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FE Industrial bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ feind: feindQuestions as Question[] });

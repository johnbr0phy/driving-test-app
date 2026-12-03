import { Question } from "@/types";
import nyboatingQuestions from "@/data/new-york-boating-safety-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NY Boating Safety bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nyboating: nyboatingQuestions as Question[] });

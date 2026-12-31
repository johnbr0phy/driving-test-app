import { Question } from "@/types";
import feenvQuestions from "@/data/feenv-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FE Environmental bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ feenv: feenvQuestions as Question[] });

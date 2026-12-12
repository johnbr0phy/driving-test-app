import { Question } from "@/types";
import texescoreQuestions from "@/data/texes-core-subjects-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The TExES Core Subjects EC-6 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ texescore: texescoreQuestions as Question[] });

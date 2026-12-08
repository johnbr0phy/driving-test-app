import { Question } from "@/types";
import nobatQuestions from "@/data/norway-boating-licence-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Båtførerprøven bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nobat: nobatQuestions as Question[] });

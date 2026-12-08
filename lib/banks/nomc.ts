import { Question } from "@/types";
import nomcQuestions from "@/data/nomc-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The MC-teori bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nomc: nomcQuestions as Question[] });

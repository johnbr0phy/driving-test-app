import { Question } from "@/types";
import defischQuestions from "@/data/de-fischerpruefung-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Fischerprüfung bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ defisch: defischQuestions as Question[] });

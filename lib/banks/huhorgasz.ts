import { Question } from "@/types";
import huhorgaszQuestions from "@/data/hu-horgaszvizsga-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Horgászvizsga bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ huhorgasz: huhorgaszQuestions as Question[] });

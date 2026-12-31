import { Question } from "@/types";
import inbcadvQuestions from "@/data/inbcadv-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IIBF BC/BF Advanced bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ inbcadv: inbcadvQuestions as Question[] });

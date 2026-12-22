import { Question } from "@/types";
import uscgoilerQuestions from "@/data/uscg-qmed-oiler-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The USCG QMED Oiler bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uscgoiler: uscgoilerQuestions as Question[] });

import { Question } from "@/types";
import uscgoupvQuestions from "@/data/uscg-oupv-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The USCG OUPV (Six-Pack) bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uscgoupv: uscgoupvQuestions as Question[] });

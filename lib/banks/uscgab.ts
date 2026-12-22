import { Question } from "@/types";
import uscgabQuestions from "@/data/uscg-able-seaman-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The USCG Able Seaman bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uscgab: uscgabQuestions as Question[] });

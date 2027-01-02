import { Question } from "@/types";
import generalappraiserQuestions from "@/data/certified-general-appraiser-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Certified General Appraiser bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ generalappraiser: generalappraiserQuestions as Question[] });

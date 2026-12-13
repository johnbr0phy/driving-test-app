import { Question } from "@/types";
import coaQuestions from "@/data/coa-ophthalmic-assistant-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The COA Ophthalmic Assistant bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ coa: coaQuestions as Question[] });

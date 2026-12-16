import { Question } from "@/types";
import snhdQuestions from "@/data/snhd-food-handler-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The SNHD Food Handler Card bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ snhd: snhdQuestions as Question[] });

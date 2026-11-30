import { Question } from "@/types";
import uksiacctvQuestions from "@/data/sia-cctv-operator-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The SIA CCTV Operator bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uksiacctv: uksiacctvQuestions as Question[] });

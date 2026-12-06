import { Question } from "@/types";
import ukaat3Questions from "@/data/aat-level-3-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AAT Level 3 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukaat3: ukaat3Questions as Question[] });

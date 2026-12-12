import { Question } from "@/types";
import ukplab1Questions from "@/data/plab-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PLAB 1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukplab1: ukplab1Questions as Question[] });

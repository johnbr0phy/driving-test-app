import { Question } from "@/types";
import fdnys60Questions from "@/data/fdny-s60-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY S-60 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnys60: fdnys60Questions as Question[] });

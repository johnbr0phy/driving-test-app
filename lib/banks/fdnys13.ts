import { Question } from "@/types";
import fdnys13Questions from "@/data/fdnys13-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY S-13 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnys13: fdnys13Questions as Question[] });

import { Question } from "@/types";
import fdnys12Questions from "@/data/fdnys12-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY S-12 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnys12: fdnys12Questions as Question[] });

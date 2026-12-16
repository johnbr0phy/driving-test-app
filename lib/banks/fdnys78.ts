import { Question } from "@/types";
import fdnys78Questions from "@/data/fdny-s78-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY S-78 Smoke Detector bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnys78: fdnys78Questions as Question[] });

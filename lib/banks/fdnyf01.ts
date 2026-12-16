import { Question } from "@/types";
import fdnyf01Questions from "@/data/fdnyf01-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY F-01 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyf01: fdnyf01Questions as Question[] });

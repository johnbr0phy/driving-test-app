import { Question } from "@/types";
import fdnyf02Questions from "@/data/fdnyf02-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY F-02 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyf02: fdnyf02Questions as Question[] });

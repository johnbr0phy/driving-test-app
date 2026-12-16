import { Question } from "@/types";
import fdnyf40Questions from "@/data/fdny-f40-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY F-40 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyf40: fdnyf40Questions as Question[] });

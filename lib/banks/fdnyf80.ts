import { Question } from "@/types";
import fdnyf80Questions from "@/data/fdny-f80-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY F-80 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyf80: fdnyf80Questions as Question[] });

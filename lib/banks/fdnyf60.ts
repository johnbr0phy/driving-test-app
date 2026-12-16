import { Question } from "@/types";
import fdnyf60Questions from "@/data/fdny-f60-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY F-60 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyf60: fdnyf60Questions as Question[] });

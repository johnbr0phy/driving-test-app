import { Question } from "@/types";
import fdnyf89Questions from "@/data/fdny-f89-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY F-89 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyf89: fdnyf89Questions as Question[] });

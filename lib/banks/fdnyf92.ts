import { Question } from "@/types";
import fdnyf92Questions from "@/data/fdny-f92-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY F-92 Marina Fire Guard bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnyf92: fdnyf92Questions as Question[] });

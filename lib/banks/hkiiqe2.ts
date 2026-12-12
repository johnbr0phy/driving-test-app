import { Question } from "@/types";
import hkiiqe2Questions from "@/data/hkiiqe2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IIQE Paper 2 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ hkiiqe2: hkiiqe2Questions as Question[] });

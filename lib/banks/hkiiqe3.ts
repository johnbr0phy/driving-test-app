import { Question } from "@/types";
import hkiiqe3Questions from "@/data/hkiiqe3-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IIQE Paper 3 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ hkiiqe3: hkiiqe3Questions as Question[] });

import { Question } from "@/types";
import hkiiqe6Questions from "@/data/hkiiqe6-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IIQE Paper 6 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ hkiiqe6: hkiiqe6Questions as Question[] });

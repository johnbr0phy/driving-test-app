import { Question } from "@/types";
import ccorig2Questions from "@/data/cco-rigger-level-2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CCO Rigger Level II bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ccorig2: ccorig2Questions as Question[] });

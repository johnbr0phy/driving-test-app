import { Question } from "@/types";
import gh300Questions from "@/data/gh300-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The GH-300 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gh300: gh300Questions as Question[] });

import { Question } from "@/types";
import nes519Questions from "@/data/nes519-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NES 519 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nes519: nes519Questions as Question[] });

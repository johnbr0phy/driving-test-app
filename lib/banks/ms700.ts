import { Question } from "@/types";
import ms700Questions from "@/data/ms700-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The MS-700 Teams Administrator bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ms700: ms700Questions as Question[] });

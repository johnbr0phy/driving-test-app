import { Question } from "@/types";
import fdnys95Questions from "@/data/fdny-s95-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY S-95 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnys95: fdnys95Questions as Question[] });

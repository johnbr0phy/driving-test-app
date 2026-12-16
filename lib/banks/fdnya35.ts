import { Question } from "@/types";
import fdnya35Questions from "@/data/fdny-a35-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FDNY A-35 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fdnya35: fdnya35Questions as Question[] });

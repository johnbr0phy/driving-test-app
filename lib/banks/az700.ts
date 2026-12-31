import { Question } from "@/types";
import az700Questions from "@/data/az700-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AZ-700 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ az700: az700Questions as Question[] });

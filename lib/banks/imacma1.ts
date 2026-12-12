import { Question } from "@/types";
import imacma1Questions from "@/data/ima-cma-part-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The IMA Management Accountant Part 1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ imacma1: imacma1Questions as Question[] });

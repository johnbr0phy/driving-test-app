import { Question } from "@/types";
import ukif2Questions from "@/data/ukif2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CII IF2 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukif2: ukif2Questions as Question[] });

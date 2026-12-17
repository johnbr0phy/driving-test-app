import { Question } from "@/types";
import nceesfsQuestions from "@/data/fundamentals-of-surveying-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The FS Surveying bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nceesfs: nceesfsQuestions as Question[] });

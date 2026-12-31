import { Question } from "@/types";
import nceespsQuestions from "@/data/nceesps-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PS Surveying bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nceesps: nceespsQuestions as Question[] });

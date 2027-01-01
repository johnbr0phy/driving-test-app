import { Question } from "@/types";
import pebctechQuestions from "@/data/pebctech-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PEBC Pharmacy Technician bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pebctech: pebctechQuestions as Question[] });

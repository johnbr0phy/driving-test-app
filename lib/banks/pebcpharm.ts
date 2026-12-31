import { Question } from "@/types";
import pebcpharmQuestions from "@/data/pebc-pharmacist-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PEBC Pharmacist bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pebcpharm: pebcpharmQuestions as Question[] });

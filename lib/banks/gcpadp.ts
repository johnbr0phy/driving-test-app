import { Question } from "@/types";
import gcpadpQuestions from "@/data/gcpadp-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Associate Data Practitioner bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gcpadp: gcpadpQuestions as Question[] });

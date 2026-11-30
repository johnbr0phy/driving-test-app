import { Question } from "@/types";
import nzsitesafeQuestions from "@/data/nz-site-safe-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NZ Site Safe Passport bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nzsitesafe: nzsitesafeQuestions as Question[] });

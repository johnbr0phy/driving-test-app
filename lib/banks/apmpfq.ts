import { Question } from "@/types";
import apmpfqQuestions from "@/data/apm-pfq-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The APM PFQ bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ apmpfq: apmpfqQuestions as Question[] });

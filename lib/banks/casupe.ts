import { Question } from "@/types";
import casupeQuestions from "@/data/ciro-supervisor-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIRO Supervisor bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ casupe: casupeQuestions as Question[] });

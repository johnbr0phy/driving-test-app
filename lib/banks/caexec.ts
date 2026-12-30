import { Question } from "@/types";
import caexecQuestions from "@/data/ciro-director-and-executive-exam-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIRO Director and Executive bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caexec: caexecQuestions as Question[] });

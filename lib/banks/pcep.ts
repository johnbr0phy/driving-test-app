import { Question } from "@/types";
import pcepQuestions from "@/data/pcep-python-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PCEP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pcep: pcepQuestions as Question[] });

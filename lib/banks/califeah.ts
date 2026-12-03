import { Question } from "@/types";
import califeahQuestions from "@/data/california-life-health-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The California Life & Health bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ califeah: califeahQuestions as Question[] });

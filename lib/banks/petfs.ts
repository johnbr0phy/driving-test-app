import { Question } from "@/types";
import petfsQuestions from "@/data/petfs-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Mechanical TFS bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ petfs: petfsQuestions as Question[] });

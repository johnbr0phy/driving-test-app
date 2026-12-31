import { Question } from "@/types";
import gcpmlQuestions from "@/data/google-cloud-machine-learning-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Google Cloud ML Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gcpml: gcpmlQuestions as Question[] });

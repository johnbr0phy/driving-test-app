import { Question } from "@/types";
import gcppneQuestions from "@/data/google-cloud-network-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Google Cloud Network Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gcppne: gcppneQuestions as Question[] });

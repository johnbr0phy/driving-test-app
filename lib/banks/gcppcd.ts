import { Question } from "@/types";
import gcppcdQuestions from "@/data/google-cloud-developer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Google Cloud Developer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gcppcd: gcppcdQuestions as Question[] });

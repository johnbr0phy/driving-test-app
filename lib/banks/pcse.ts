import { Question } from "@/types";
import pcseQuestions from "@/data/google-cloud-security-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Google Cloud Security Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pcse: pcseQuestions as Question[] });

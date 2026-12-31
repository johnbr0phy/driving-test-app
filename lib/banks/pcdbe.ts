import { Question } from "@/types";
import pcdbeQuestions from "@/data/google-cloud-database-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Google Cloud Database Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pcdbe: pcdbeQuestions as Question[] });

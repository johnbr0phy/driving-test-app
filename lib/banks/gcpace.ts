import ja from "@/i18n/gcpace/ja.json";
import es from "@/i18n/gcpace/es.json";
import { Question } from "@/types";
import gcpaceQuestions from "@/data/google-cloud-associate-cloud-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Associate Cloud Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gcpace: gcpaceQuestions as Question[] }, { gcpace: { es, ja } });

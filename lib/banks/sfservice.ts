import { Question } from "@/types";
import sfserviceQuestions from "@/data/salesforce-service-consultant-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Salesforce Service Consultant bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ sfservice: sfserviceQuestions as Question[] });

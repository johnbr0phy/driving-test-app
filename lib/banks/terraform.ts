import { Question } from "@/types";
import terraformQuestions from "@/data/terraform-associate-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Terraform Associate bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ terraform: terraformQuestions as Question[] });

import { Question } from "@/types";
import cmsrnQuestions from "@/data/cmsrn-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CMSRN bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cmsrn: cmsrnQuestions as Question[] });

import { Question } from "@/types";
import okroofQuestions from "@/data/oklahoma-commercial-roofing-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The OK Commercial Roofing bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ okroof: okroofQuestions as Question[] });

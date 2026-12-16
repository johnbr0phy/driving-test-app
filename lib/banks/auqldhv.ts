import { Question } from "@/types";
import auqldhvQuestions from "@/data/queensland-heavy-vehicle-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Queensland Heavy Vehicle bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ auqldhv: auqldhvQuestions as Question[] });

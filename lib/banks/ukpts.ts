import { Question } from "@/types";
import ukptsQuestions from "@/data/network-rail-pts-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Network Rail PTS bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukpts: ukptsQuestions as Question[] });

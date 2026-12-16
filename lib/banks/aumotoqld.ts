import { Question } from "@/types";
import aumotoqldQuestions from "@/data/queensland-motorcycle-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Queensland Motorcycle bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ aumotoqld: aumotoqldQuestions as Question[] });

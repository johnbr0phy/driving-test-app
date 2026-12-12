import { Question } from "@/types";
import aucapstoneQuestions from "@/data/capstone-electrician-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Capstone Electrician bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ aucapstone: aucapstoneQuestions as Question[] });

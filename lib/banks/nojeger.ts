import { Question } from "@/types";
import nojegerQuestions from "@/data/no-jegerproven-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Jegerprøven bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nojeger: nojegerQuestions as Question[] });

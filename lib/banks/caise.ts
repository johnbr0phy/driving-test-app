import { Question } from "@/types";
import caiseQuestions from "@/data/ciro-ise-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIRO ISE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caise: caiseQuestions as Question[] });

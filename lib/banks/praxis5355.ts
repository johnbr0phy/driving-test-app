import { Question } from "@/types";
import praxis5355Questions from "@/data/praxis-special-education-5355-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Praxis 5355 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ praxis5355: praxis5355Questions as Question[] });

import { Question } from "@/types";
import praxis5403Questions from "@/data/school-psychologist-5403-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The School Psychologist bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ praxis5403: praxis5403Questions as Question[] });

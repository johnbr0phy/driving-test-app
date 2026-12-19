import { Question } from "@/types";
import praxis5422Questions from "@/data/school-counselor-5422-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Counselor 5422 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ praxis5422: praxis5422Questions as Question[] });

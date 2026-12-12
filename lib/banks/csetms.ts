import { Question } from "@/types";
import csetmsQuestions from "@/data/cset-multiple-subjects-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CSET Multiple Subjects bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ csetms: csetmsQuestions as Question[] });

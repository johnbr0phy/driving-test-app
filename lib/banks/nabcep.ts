import { Question } from "@/types";
import nabcepQuestions from "@/data/nabcep-photovoltaic-associate-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NABCEP PVA bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nabcep: nabcepQuestions as Question[] });

import { Question } from "@/types";
import ncccotelescopicQuestions from "@/data/nccco-telescopic-boom-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CCO Telescopic Boom Crane bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ncccotelescopic: ncccotelescopicQuestions as Question[] });

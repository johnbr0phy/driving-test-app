import { Question } from "@/types";
import krhistQuestions from "@/data/kr-history-basic-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The 한능검 기본 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ krhist: krhistQuestions as Question[] });

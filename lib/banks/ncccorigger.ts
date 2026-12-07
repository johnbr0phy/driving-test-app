import { Question } from "@/types";
import ncccoriggerQuestions from "@/data/nccco-rigger-signalperson-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NCCCO Rigger & Signalperson bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ncccorigger: ncccoriggerQuestions as Question[] });

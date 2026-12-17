import { Question } from "@/types";
import nlwftpeszQuestions from "@/data/wft-pe-schadeverzekering-zakelijk-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PE Schade zakelijk bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nlwftpesz: nlwftpeszQuestions as Question[] });

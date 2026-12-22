import { Question } from "@/types";
import cferQuestions from "@/data/cbspd-cfer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CFER (CBSPD) bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cfer: cferQuestions as Question[] });

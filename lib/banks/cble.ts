import { Question } from "@/types";
import cbleQuestions from "@/data/customs-broker-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Customs Broker (CBLE) bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cble: cbleQuestions as Question[] });

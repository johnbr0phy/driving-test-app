import { Question } from "@/types";
import notaryCaQuestions from "@/data/notary-ca-questions.json";
import notaryNyQuestions from "@/data/notary-ny-questions.json";
import { registerExamBanks } from "@/lib/examData";

// State variant banks for the notary family. Imported for its side effect by the
// app/notary/[state] pages only, so other exams never bundle these.
registerExamBanks({
  "notary-ca": notaryCaQuestions as Question[],
  "notary-ny": notaryNyQuestions as Question[],
});

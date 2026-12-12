import { Question } from "@/types";
import ncccolatticeQuestions from "@/data/nccco-lattice-boom-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CCO Lattice Boom Crane bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ncccolattice: ncccolatticeQuestions as Question[] });

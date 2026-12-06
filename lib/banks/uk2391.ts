import { Question } from "@/types";
import uk2391Questions from "@/data/uk-2391-inspection-testing-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The 2391 Inspection and Testing bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ uk2391: uk2391Questions as Question[] });

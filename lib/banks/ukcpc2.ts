import { Question } from "@/types";
import ukcpc2Questions from "@/data/uk-cpc-case-studies-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CPC Case Studies bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukcpc2: ukcpc2Questions as Question[] });

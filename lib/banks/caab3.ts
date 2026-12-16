import { Question } from "@/types";
import caab3Questions from "@/data/alberta-class-3-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Alberta Class 3 Truck bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ caab3: caab3Questions as Question[] });

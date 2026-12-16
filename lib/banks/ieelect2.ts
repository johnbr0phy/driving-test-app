import { Question } from "@/types";
import ieelect2Questions from "@/data/ie-electrical-phase2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Electrical Phase 2 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ieelect2: ieelect2Questions as Question[] });

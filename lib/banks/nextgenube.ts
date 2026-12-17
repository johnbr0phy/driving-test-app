import { Question } from "@/types";
import nextgenubeQuestions from "@/data/us-bar-legal-reasoning-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The US Bar bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nextgenube: nextgenubeQuestions as Question[] });

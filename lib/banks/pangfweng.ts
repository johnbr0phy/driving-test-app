import { Question } from "@/types";
import pangfwengQuestions from "@/data/palo-alto-ngfw-engineer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Palo Alto NGFW Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pangfweng: pangfwengQuestions as Question[] });

import { Question } from "@/types";
import warstQuestions from "@/data/wa-skippers-ticket-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The WA Skipper's Ticket bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ warst: warstQuestions as Question[] });

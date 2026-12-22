import { Question } from "@/types";
import onmortgageQuestions from "@/data/ontario-mortgage-agent-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ontario Mortgage Agent bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ onmortgage: onmortgageQuestions as Question[] });

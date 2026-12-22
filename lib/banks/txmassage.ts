import es from "@/i18n/txmassage/es.json";
import { Question } from "@/types";
import txmassageQuestions from "@/data/texas-massage-therapist-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Texas Massage bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ txmassage: txmassageQuestions as Question[] }, { txmassage: { es } });

import es from "@/i18n/txlimited/es.json";
import { Question } from "@/types";
import txlimitedQuestions from "@/data/texas-limited-lines-agent-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Texas Limited Lines bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ txlimited: txlimitedQuestions as Question[] }, { txlimited: { es } });

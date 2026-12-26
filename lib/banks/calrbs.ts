import zh from "@/i18n/calrbs/zh.json";
import es from "@/i18n/calrbs/es.json";
import { Question } from "@/types";
import calrbsQuestions from "@/data/california-rbs-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The California RBS bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ calrbs: calrbsQuestions as Question[] }, { calrbs: { es, zh } });

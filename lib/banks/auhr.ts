import ar from "@/i18n/auhr/ar.json";
import zh from "@/i18n/auhr/zh.json";
import es from "@/i18n/auhr/es.json";
import { Question } from "@/types";
import auhrQuestions from "@/data/nsw-heavy-vehicle-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NSW HR licence bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ auhr: auhrQuestions as Question[] }, { auhr: { es, zh, ar } });

import zh from "@/i18n/nyctlc/zh.json";
import ar from "@/i18n/nyctlc/ar.json";
import es from "@/i18n/nyctlc/es.json";
import type { Question } from "@/types";
import questions from "@/data/nyctlc-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ nyctlc: questions as Question[] }, { nyctlc: { es, ar, zh } });

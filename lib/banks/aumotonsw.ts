import ar from "@/i18n/aumotonsw/ar.json";
import zh from "@/i18n/aumotonsw/zh.json";
import ko from "@/i18n/aumotonsw/ko.json";
import es from "@/i18n/aumotonsw/es.json";
import { Question } from "@/types";
import aumotonswQuestions from "@/data/nsw-rider-knowledge-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NSW Rider Knowledge bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ aumotonsw: aumotonswQuestions as Question[] }, { aumotonsw: { es, zh, ko, ar } });

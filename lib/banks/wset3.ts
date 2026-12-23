import es from "@/i18n/wset3/es.json";
import { Question } from "@/types";
import wset3Questions from "@/data/wset-level-3-wines-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The WSET Level 3 Wines bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ wset3: wset3Questions as Question[] }, { wset3: { es } });

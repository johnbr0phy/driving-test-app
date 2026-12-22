import es from "@/i18n/mnsalonmgr/es.json";
import { Question } from "@/types";
import mnsalonmgrQuestions from "@/data/minnesota-salon-manager-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Minnesota Salon Manager bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ mnsalonmgr: mnsalonmgrQuestions as Question[] }, { mnsalonmgr: { es } });

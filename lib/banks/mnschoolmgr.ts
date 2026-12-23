import es from "@/i18n/mnschoolmgr/es.json";
import { Question } from "@/types";
import mnschoolmgrQuestions from "@/data/minnesota-school-manager-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Minnesota School Manager bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ mnschoolmgr: mnschoolmgrQuestions as Question[] }, { mnschoolmgr: { es } });

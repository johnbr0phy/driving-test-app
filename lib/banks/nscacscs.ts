import es from "@/i18n/nscacscs/es.json";
import { Question } from "@/types";
import nscacscsQuestions from "@/data/nsca-cscs-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NSCA CSCS bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nscacscs: nscacscsQuestions as Question[] }, { nscacscs: { es } });

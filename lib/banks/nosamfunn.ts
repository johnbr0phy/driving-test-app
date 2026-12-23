import es from "@/i18n/nosamfunn/es.json";
import { Question } from "@/types";
import nosamfunnQuestions from "@/data/no-samfunnskunnskap-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Statsborgerprøven bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nosamfunn: nosamfunnQuestions as Question[] }, { nosamfunn: { es } });

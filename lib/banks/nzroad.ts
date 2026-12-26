import ar from "@/i18n/nzroad/ar.json";
import ko from "@/i18n/nzroad/ko.json";
import { Question } from "@/types";
import nzroadQuestions from "@/data/nz-learner-licence-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The New Zealand learner licence bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nzroad: nzroadQuestions as Question[] }, { nzroad: { ar, ko } });

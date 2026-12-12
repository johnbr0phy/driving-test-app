import { Question } from "@/types";
import databricksdeQuestions from "@/data/databricks-data-engineer-associate-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Databricks Data Engineer bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ databricksde: databricksdeQuestions as Question[] });

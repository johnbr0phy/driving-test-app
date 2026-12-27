import ja from "@/i18n/gcworkspace/ja.json";
import { Question } from "@/types";
import gcworkspaceQuestions from "@/data/associate-google-workspace-administrator-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Google Workspace Admin bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gcworkspace: gcworkspaceQuestions as Question[] }, { gcworkspace: { ja } });

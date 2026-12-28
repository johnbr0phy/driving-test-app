import { Question } from "@/types";
import gh900Questions from "@/data/github-foundations-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The GitHub Foundations bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ gh900: gh900Questions as Question[] });

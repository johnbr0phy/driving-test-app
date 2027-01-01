import { Question } from "@/types";
import az802Questions from "@/data/az802-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AZ-802 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ az802: az802Questions as Question[] });

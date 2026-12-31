import { Question } from "@/types";
import az140Questions from "@/data/az140-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The AZ-140 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ az140: az140Questions as Question[] });

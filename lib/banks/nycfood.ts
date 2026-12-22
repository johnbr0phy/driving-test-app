import type { Question } from "@/types";
import nycfoodQuestions from "@/data/nycfood-questions.json";
import es from "@/i18n/nycfood/es.json";
import zh from "@/i18n/nycfood/zh.json";
import ru from "@/i18n/nycfood/ru.json";
import bn from "@/i18n/nycfood/bn.json";
import { registerExamBanks } from "@/lib/examData";

// Only text varies. Keep one canonical question, answer key and category per ID.
// Like the base bank, these texts stay on the server until v1BankForAccess
// selects the rows this learner can see.
type Text = Pick<Question, "question" | "optionA" | "optionB" | "optionC" | "optionD" | "explanation">;
const questions = nycfoodQuestions as Question[];
function translated(strings: Record<string, Text>): Question[] {
  return questions.map(q => {
    const text = strings[q.questionId];
    if (!text) throw new Error(`Missing NYC Food Protection translation for ${q.questionId}`);
    return { ...q, ...text };
  });
}

registerExamBanks({ nycfood: questions }, {
  nycfood: { es: translated(es), zh: translated(zh), ru: translated(ru), bn: translated(bn) },
});

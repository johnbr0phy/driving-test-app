import { Question } from "@/types";
import nyrealestateQuestions from "@/data/new-york-real-estate-salesperson-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The NY Real Estate Salesperson bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ nyrealestate: nyrealestateQuestions as Question[] });

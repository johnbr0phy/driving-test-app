import { Question } from "@/types";
import ukecsQuestions from "@/data/uk-ecs-hse-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ECS HS&E Assessment bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukecs: ukecsQuestions as Question[] });

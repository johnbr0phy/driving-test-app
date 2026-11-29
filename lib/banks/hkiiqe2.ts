import { Question } from "@/types";
import hkiiqe2Questions from "@/data/hkiiqe2-questions.json";
import { registerExamBanks } from "@/lib/examData";

// Load only the original IIQE Paper II practice bank for this exam.
registerExamBanks({ hkiiqe2: hkiiqe2Questions as Question[] });

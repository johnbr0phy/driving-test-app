import { Question } from "@/types";
import hkiiqe3Questions from "@/data/hkiiqe3-questions.json";
import { registerExamBanks } from "@/lib/examData";

registerExamBanks({ hkiiqe3: hkiiqe3Questions as Question[] });

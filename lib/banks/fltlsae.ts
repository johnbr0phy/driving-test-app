import { Question } from "@/types";
import fltlsaeQuestions from "@/data/fltlsae-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Florida TLSAE bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ fltlsae: fltlsaeQuestions as Question[] });

import es from "@/i18n/flcam/es.json";
import { Question } from "@/types";
import flcamQuestions from "@/data/flcam-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Florida CAM bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ flcam: flcamQuestions as Question[] }, { flcam: { es } });

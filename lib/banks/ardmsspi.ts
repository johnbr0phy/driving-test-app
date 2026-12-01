import { Question } from "@/types";
import ardmsspiQuestions from "@/data/ardms-spi-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ARDMS SPI bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ardmsspi: ardmsspiQuestions as Question[] });

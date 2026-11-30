import { Question } from "@/types";
import ukcitbmapQuestions from "@/data/citb-managers-professionals-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CITB Managers and Professionals bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ ukcitbmap: ukcitbmapQuestions as Question[] });

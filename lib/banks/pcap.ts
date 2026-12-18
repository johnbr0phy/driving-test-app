import { Question } from "@/types";
import pcapQuestions from "@/data/pcap-python-programmer-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The PCAP bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ pcap: pcapQuestions as Question[] });

import { Question } from "@/types";
import asa101Questions from "@/data/asa-101-keelboat-sailing-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The ASA 101 Keelboat Sailing bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ asa101: asa101Questions as Question[] });

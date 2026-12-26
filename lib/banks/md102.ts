import zh from "@/i18n/md102/zh.json";
import de from "@/i18n/md102/de.json";
import ja from "@/i18n/md102/ja.json";
import fr from "@/i18n/md102/fr.json";
import es from "@/i18n/md102/es.json";
import { Question } from "@/types";
import md102Questions from "@/data/microsoft-md-102-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Microsoft MD-102 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ md102: md102Questions as Question[] }, { md102: { es, fr, ja, de, zh } });

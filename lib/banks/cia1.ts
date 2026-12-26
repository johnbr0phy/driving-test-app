import zh from "@/i18n/cia1/zh.json";
import es from "@/i18n/cia1/es.json";
import de from "@/i18n/cia1/de.json";
import fr from "@/i18n/cia1/fr.json";
import { Question } from "@/types";
import cia1Questions from "@/data/cia-part-1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The CIA Part 1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cia1: cia1Questions as Question[] }, { cia1: { es, zh, de, fr } });

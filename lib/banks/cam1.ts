import ar from "@/i18n/cam1/ar.json";
import es from "@/i18n/cam1/es.json";
import fr from "@/i18n/cam1/fr.json";
import { Question } from "@/types";
import cam1Questions from "@/data/ontario-m1-questions.json";
import { registerExamBanks } from "@/lib/examData";

// The Ontario M1 bank. Imported for its side effect by this exam's app pages only,
// so no other exam's pages bundle it.
registerExamBanks({ cam1: cam1Questions as Question[] }, { cam1: { es, ar, fr } });

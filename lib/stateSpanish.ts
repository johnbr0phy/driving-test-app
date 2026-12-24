import type { ExamConfig, ExamTranslation } from "./exams";
import labels from "./stateLabels.es.json";

const families: Record<string, { subject: string; short: string; slug: string }> = {
  cna: { subject: "auxiliar de enfermería (CNA)", short: "CNA", slug: "cna" },
  cosmetology: { subject: "cosmetología", short: "Cosmetología", slug: "cosmetologia" },
  barber: { subject: "barbería", short: "Barbería", slug: "barberia" },
  esthetician: { subject: "estética", short: "Estética", slug: "estetica" },
  nailtech: { subject: "técnico de uñas", short: "Técnico de uñas", slug: "tecnico-de-unas" },
  insurance: { subject: "seguros de vida y salud", short: "Vida y salud", slug: "seguros-de-vida-y-salud" },
  pnc: { subject: "seguros de propiedad y responsabilidad civil", short: "Seguros P&C", slug: "seguros-de-propiedad-y-responsabilidad-civil" },
  notary: { subject: "notario público", short: "Notario público", slug: "notario-publico" },
  realestate: { subject: "agente de bienes raíces", short: "Bienes raíces", slug: "bienes-raices" },
  realestatebroker: { subject: "corredor de bienes raíces", short: "Corredor inmobiliario", slug: "corredor-de-bienes-raices" },
};

const stateNames: Record<string, string> = {
  MO: "Misuri", NM: "Nuevo México", NY: "Nueva York", PA: "Pensilvania",
};

export function stateNameEs(state: { code: string; name: string }) {
  return stateNames[state.code] ?? state.name;
}

// The same topic or paper can occur across many boards, written with
// different capitalization and either "and" or "&".
export function stateLabelEs(label: string): string {
  const key = label.toLowerCase().replaceAll(" & ", " and ");
  const translated = (labels as Record<string, string>)[key];
  if (!translated) throw new Error(`Missing Spanish state label: ${label}`);
  return translated;
}

export function stateSpanishTranslation(exam: ExamConfig): ExamTranslation {
  const { subject, short, slug } = families[exam.variantOf!];
  const state = stateNameEs(exam.jurisdiction!);
  const stateSlug = state.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/ +/g, "-");
  const fullName = `Examen de ${subject} de ${state}`;
  const sets = exam.trainingSets.map(set => [set.setNumber, {
    name: stateLabelEs(set.name),
    weightLabel: exam.statePracticeCount
      ? `${set.categories.reduce((n, c) => n + (exam.blueprint[c] ?? 0), 0)} de ${exam.questionsPerTest} preguntas`
      : `${set.size / exam.testCount} de ${exam.questionsPerTest} preguntas por examen`,
    ...(set.partNames ? { partNames: set.partNames.map(stateLabelEs) } : {}),
  }]);
  return {
    landingPath: `/es/examen-${slug}/${stateSlug}`,
    name: `Examen de práctica de ${subject} de ${state}`,
    shortName: `${short} de ${state}`,
    examLabel: fullName,
    fullName,
    trainingSets: Object.fromEntries(sets),
    categoryLabels: Object.fromEntries(Object.entries(exam.categoryLabels).map(([key, value]) => [key, stateLabelEs(value)])),
    copy: {
      guestPrompt: `para guardar tu progreso en ${subject} de ${state} y repasar tus errores`,
      trainingHeading: "Practica por tema",
      trainingSub: `${exam.trainingSets.length} grupos de preguntas sobre el temario de ${state}. Las preguntas que falles volverán a aparecer.`,
      testsHeading: exam.statePracticeCount
        ? `Exámenes cortos y un simulacro ${exam.statePapers ? "combinado" : "completo"} de ${exam.questionsPerTest} preguntas`
        : `${exam.testCount} exámenes de práctica de ${exam.questionsPerTest} preguntas`,
      heroSubs: [
        `Empieza por «${stateLabelEs(exam.trainingSets[0].name)}».`,
        "Repasa un tema y pon a prueba lo que aprendiste.",
        "Haz un examen para ver qué temas te conviene repasar.",
        "Lee las explicaciones y vuelve a intentar las preguntas que fallaste.",
        `Completaste la práctica de ${state}. Puedes volver a cualquier tema.`,
      ],
      sourceLine: `Preguntas originales basadas en el temario de ${subject} de ${state}. Tigertest es independiente de la entidad que administra el examen.`,
    },
  };
}

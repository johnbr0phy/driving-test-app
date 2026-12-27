import { type ExamConfig, examTestLength, localizeExam, stateBankTotal } from "./exams";
import { v1FreeCounts } from "./examFreeCounts";
import type { TranslatedLandingContent } from "./landingContent";
import { stateExamFacts } from "./stateLandings";
import { stateNameEs } from "./stateSpanish";
import formats from "./stateExamFormats.es.json";

// Each summary translates the local format in stateExamFacts, which may
// differ from the length and scoring of the combined practice form.
const example: Record<string, string> = {
  cna: "Al repasar un traslado de la cama a la silla de ruedas, ordena los pasos. ¿En qué momento comprobarías los frenos? ¿Qué harías si el paciente se mareara?",
  cosmetology: "Compara dos casos de coloración con el mismo tono inicial. En uno, el cabello ya está decolorado. Explica qué comprobarías antes de elegir el producto.",
  barber: "Imagina que un cliente tiene una pequeña lesión en la zona que vas a afeitar. Explica cómo cambiaría el servicio y qué harías con cada instrumento al terminar.",
  esthetician: "En una consulta previa a una exfoliación, el cliente menciona un tratamiento reciente. Anota qué preguntarías antes de decidir si debes posponer el servicio.",
  nailtech: "Separa los utensilios de una manicura en dos grupos, los desechables y los reutilizables. Describe cómo limpiarías y desinfectarías estos últimos.",
  insurance: "Imagina que el titular quiere cambiar al beneficiario de una póliza de vida. Identifica quién puede solicitar el cambio y qué cambia si el beneficiario es irrevocable.",
  pnc: "Piensa en un incendio que daña una vivienda y la casa vecina. Distingue el daño a la propiedad asegurada del posible reclamo de responsabilidad civil.",
  notary: "Compara un reconocimiento de firma con una declaración jurada. Explica en cuál de los dos actos debes tomar juramento y qué certificas en cada caso.",
  realestate: "Imagina que un comprador entrega un depósito y después se cancela el contrato. Identifica quién custodia el dinero y qué cláusula determina su devolución.",
  realestatebroker: "Un comprador y un vendedor reclaman el mismo depósito. Distingue las obligaciones del corredor respecto a la cuenta de garantía y los pasos para resolver el conflicto.",
};

function languageNote(exam: ExamConfig): string {
  const state = exam.jurisdiction!.code;
  if (state === "VA" && exam.theoryProvider) {
    return "Puedes practicar todo en español. En el examen oficial, las preguntas sobre las leyes de Virginia solo se presentan en inglés. Repasa también el enunciado en inglés que aparece en la explicación de esas preguntas.";
  }
  if (state === "CA" && ["cosmetology", "esthetician", "barber", "nailtech"].includes(exam.variantOf!)) return "California ofrece el examen escrito de licencia en español. Desde 2022 no exige una prueba práctica para obtener estas licencias. Cuando la junta apruebe tu solicitud, consulta el manual de PSI para reservar en español.";
  if (exam.id === "cna-fl") return "Prometric ofrece la prueba escrita en español, pero la evaluación de destrezas clínicas se hace en inglés. Practica también cómo explicar los pasos y dar instrucciones al paciente en inglés.";
  if (exam.id === "realestate-fl") return "Puedes presentar el examen de agente inmobiliario en español. Indica que quieres la versión en español cuando reserves con el proveedor de exámenes.";
  if (exam.id === "cna-tx") return "La prueba escrita u oral está disponible en español. En Texas debes demostrar las destrezas en inglés. Practica también cómo dar instrucciones al paciente en ese idioma.";
  if (exam.id === "cna-ut") return "La prueba escrita está en inglés. TMU permite ver la traducción de cada pregunta al español. También hay una versión con audio.";
  if (exam.id === "cna-nm") return "Puedes cambiar entre español e inglés durante la prueba de conocimientos. Headmaster también ofrece una versión con audio.";
  if (exam.id === "cna-in") return "Puedes elegir español para el examen escrito. Para la versión con lector necesitas una adaptación aprobada.";
  if (exam.id === "cna-ar") return "La prueba de conocimientos se ofrece en español e inglés. Si necesitas audio, consulta las condiciones para las primeras 67 preguntas.";
  if (exam.id === "notary-ny") return "El Departamento de Estado de Nueva York ofrece el examen en español si lo solicitas. Si te examinas en la ciudad de Nueva York debes inscribirte con antelación.";
  if (exam.id === "barber-ks") return "Puedes solicitar la prueba de teoría en español. Confirma por separado el idioma de la prueba de normas de Kansas.";
  if (exam.variantOf === "insurance" || exam.variantOf === "pnc") return "Tigertest ofrece las preguntas y explicaciones en español. Al reservar, comprueba el idioma de cada ramo y si tu licencia requiere inscribirte en varias pruebas.";
  return "Puedes practicar en español en Tigertest. Al inscribirte en el examen oficial, selecciona el idioma de la prueba escrita y confirma por separado las opciones de cada parte.";
}

const tests = (n: number) => n === 1 ? "1 examen" : `${n} exámenes`;

export function stateSpanishLanding(variant: ExamConfig): TranslatedLandingContent {
  const exam = localizeExam(variant, "es");
  const facts = stateExamFacts(exam.id);
  const state = stateNameEs(exam.jurisdiction!);
  const summary = (formats as Record<string, string>)[exam.id];
  const source = facts?.rows.find(row => row.url && /^(Format|Exam|Exams|Questions|Length|Bulletin|Candidate handbook)/i.test(row.label))?.url
    ?? facts?.rows.find(row => row.url)?.url;
  if (!source || !summary || !example[exam.variantOf!]) throw new Error(`Missing Spanish state facts for ${exam.id}`);

  const access = v1FreeCounts(exam);
  const total = stateBankTotal(exam);
  const short = Array.from({ length: exam.statePracticeCount ?? 0 }, (_, i) => String(examTestLength(exam, i + 2)));
  const lengths = new Intl.ListFormat("es").format(short);
  const forms = exam.stateBank
    ? `El simulacro ${exam.statePapers ? "combinado" : "completo"} reúne ${exam.questionsPerTest} preguntas. Los tres exámenes cortos, de ${lengths} preguntas, se reparten las ${total} de la práctica.`
    : short.length
    ? `El simulacro ${exam.statePapers ? "combinado" : "completo"} reúne ${total} preguntas. También puedes practicarlas en tres exámenes cortos de ${lengths} preguntas.`
    : `La práctica incluye ${exam.testCount} exámenes de ${exam.questionsPerTest} preguntas cada uno.`;
  const papers = exam.statePapers?.map((p, i) => {
    const count = examTestLength(exam, exam.testCount + short.length + i + 1);
    return `${p.label} (${count} preguntas${p.minutes ? `, ${p.minutes} minutos` : ""})`;
  });
  const score = exam.passPct === null
    ? "El simulacro muestra cuántas respuestas acertaste. Revisa el resultado de cada tema para decidir qué volver a estudiar."
    : `${exam.passIsTarget ? "La meta de práctica de Tigertest" : "El mínimo para aprobar el simulacro"} es del ${exam.passPct}%. La entidad examinadora aplica sus propios criterios de calificación.`;
  const topics = Object.entries(exam.blueprint).sort(([, a], [, b]) => b - a);
  const [largest, weight] = topics[0];
  const focus = exam.categoryLabels[largest];
  const first = exam.trainingSets[0].name;
  return {
    metaTitle: `${exam.shortName} en español 2027 - Examen de práctica gratis`,
    metaDescription: `${exam.name} en español. Repasa ${total} preguntas con explicaciones. Consulta el formato oficial y empieza gratis.`,
    keywords: `${exam.examLabel} en español, ${exam.shortName}, simulacro de ${state}`,
    breadcrumb: { home: "Inicio", allTests: "Todos los exámenes", current: exam.shortName },
    h1: `${exam.name} en español 2027`,
    subtitle: `${total} preguntas con explicaciones para preparar el examen de ${state}. Empieza gratis, sin necesidad de crear una cuenta.`,
    facts: {
      h2: `Cómo es el examen oficial en ${state}`,
      answer: summary,
      tigertest: `En Tigertest puedes practicar en español. ${forms}`,
      rows: [
        { label: "Preguntas originales de Tigertest", value: String(total) },
        { label: "Grupos de práctica por tema", value: String(exam.trainingSets.length) },
        { label: "Preguntas de entrenamiento gratis", value: String(access.freeQuestions) },
        { label: "Exámenes de práctica gratis", value: `${access.freeTests} de ${access.tests}` },
      ],
      footnote: "Consulta el formato y los requisitos vigentes en",
      source: { name: `la información oficial del examen de ${state}`, url: source },
    },
    howItWorks: {
      h2: "Cómo practicar en español",
      cards: [
        { h3: "Repasa un tema", p: `Empieza con «${first}». Lee la explicación después de cada respuesta. Las preguntas que falles volverán a aparecer.` },
        { h3: "Pon a prueba tus conocimientos", p: papers
          ? `Puedes practicar cada parte por separado. ${new Intl.ListFormat("es").format(papers)}.`
          : `Haz un examen y revisa los errores al terminar. Si te cuesta «${focus}», vuelve a ese tema antes del siguiente intento.` },
      ],
    },
    topics: {
      h2: `Temas de la práctica de ${state}`,
      p: `Esta es la distribución de las ${exam.questionsPerTest} preguntas de ${exam.statePracticeCount ? "la prueba completa" : "cada prueba"} de Tigertest. El examen oficial puede incluir preguntas adicionales sin puntaje.`,
      items: topics.map(([key, n]) => `${exam.categoryLabels[key]} (${n} ${n === 1 ? "pregunta" : "preguntas"})`),
    },
    howToPass: {
      h2: `Cómo preparar el examen de ${state}`,
      steps: [
        { h3: `1. Reserva tiempo para «${focus}»`, p: `Este tema aporta ${weight} de las ${exam.questionsPerTest} preguntas del simulacro. Anota qué conceptos confundiste y busca un ejemplo de cada uno.` },
        { h3: "2. Resuelve un caso concreto", p: example[exam.variantOf!] },
        { h3: "3. Revisa las reglas de tu estado", p: `Si una explicación menciona un requisito de ${state}, comprueba a quién se aplica y en qué momento. Repítelo con tus propias palabras antes de volver a contestar.` },
      ],
    },
    faqTitle: `Preguntas frecuentes sobre ${exam.shortName}`,
    faqs: [
      { q: `¿Cómo elijo el idioma del examen en ${state}?`, a: languageNote(exam) },
      { q: "¿Cómo se califica el simulacro?", a: score },
      { q: "¿Son preguntas oficiales?", a: `Tigertest crea sus propias preguntas para repasar el temario de ${state}. Para obtener la credencial debes cumplir los requisitos de la entidad examinadora.` },
      { q: "¿Qué incluye la práctica gratuita?", a: `Puedes empezar sin cuenta con ${access.freeQuestions} preguntas de entrenamiento y ${tests(access.freeTests)} de práctica. Tigertest Premium añade ${access.questions - access.freeQuestions} preguntas de entrenamiento y ${tests(access.tests - access.freeTests)} más.` },
    ],
    ...(exam.jurisdiction!.code === "CA" && ["cosmetology", "esthetician", "barber", "nailtech"].includes(exam.variantOf!) ? { faqLink: { prompt: "Más información:", label: "idiomas y requisitos de la junta de California", href: "https://barbercosmo.ca.gov/applicants/national.shtml" } } :
      exam.id === "cna-fl" ? { faqLink: { prompt: "Más información:", label: "boletín de candidatos de Florida de Prometric", href: "https://www.prometric.com/files/Nurse-Aide/FL-CNA-CIB.pdf" } } :
      exam.id === "realestate-fl" ? { faqLink: { prompt: "Más información:", label: "instrucciones de solicitud de la licencia de Florida", href: "https://www2.myfloridalicense.com/re/documents/DBPR_RE_1_Sales_Associate_Application.pdf" } } : {}),
    finalCta: { h2: `Practica ${exam.shortName} en español`, p: `Empieza gratis por «${first}» y comprueba cada respuesta con su explicación.` },
  };
}

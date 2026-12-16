import type { HomeCopy } from "../homeCopy";
import { pt } from "./pt";

// Brazil shares the Portuguese language selector with Portugal. Its catalog
// starts with the OAB, so the driving-test FAQ does not apply here.
export const ptBR: HomeCopy = {
  ...pt,
  findYourTest: "Encontre seu simulado",
  answeredThisWeek: "questões respondidas nesta semana",
  popularThisWeek: "Mais procurados da semana",
  testsFor: (inName) => `Simulados para ${inName}`,
  listName: (inName) => `Simulados do Tigertest para ${inName}`,
  usExamPrompt: "Vai fazer uma prova nos Estados Unidos?",
  seeAllTests: (n) => `Ver os ${n} simulados`,
  requestTitle: "Não encontrou sua prova?",
  requestBody: "Conte para qual prova você está estudando. Usamos as sugestões para escolher os próximos simulados.",
  requestCta: "Sugerir uma prova",
  search: {
    ...pt.search,
    placeholder: "Buscar prova ou profissão",
    label: "Buscar simulados",
    clear: "Limpar busca",
  },
  pills: {
    ...pt.pills,
    showTestsFor: "Mostrar simulados para",
    testsByCountry: "Simulados por país",
    countryTests: (name) => `Simulados para ${name}`,
    saved: "Preferência salva. Seu progresso continua o mesmo em todos os países.",
    geo: (inName) => `Você está vendo simulados para ${inName} com base na sua localização. É possível mudar de país a qualquer momento.`,
  },
  faqs: ({ authority }) => [
    {
      q: "Qual fase da OAB posso praticar?",
      a: "Os simulados cobrem a prova objetiva da 1ª fase do Exame de Ordem Unificado. A prova prático-profissional da 2ª fase fica de fora.",
    },
    {
      q: "Como faço para revisar uma matéria?",
      a: "Escolha uma matéria no painel e responda às questões. Confira o comentário de cada resposta e tente novamente as que errou. Para revisar várias matérias de uma vez, faça um simulado.",
    },
    {
      q: "Posso começar de graça?",
      a: "Sim. Você começa grátis, sem precisar criar uma conta. Se quiser acessar as demais questões, os outros simulados e as estatísticas completas, o Premium é uma compra única, sem assinatura.",
    },
    {
      q: "Como salvo meu progresso em outro dispositivo?",
      a: "Crie uma conta gratuita e entre com a mesma conta no celular e no computador para continuar de onde parou.",
    },
    {
      q: "As questões são oficiais?",
      a: `Não. O Tigertest cria questões próprias e não tem vínculo com ${authority}.`,
    },
  ],
};

// Only the text of the heading changes. /tests anchors use the catalog title.
export const groupTitlesBR: Record<string, string> = {
  "Brazil professional and licensing exams": "Exames profissionais no Brasil",
  "Workplace & job certifications": "Certificações profissionais",
  "Accounting, CPA and finance exams": "Contabilidade, CPA e finanças",
  "Graduate school admissions": "Seleção para a pós-graduação",
  "English language tests": "Provas de inglês",
  "IT certifications": "Certificações de TI",
  "Business and project management": "Negócios e gestão de projetos",
  "International doctor, nurse and pharmacist licensing exams": "Habilitação no exterior para médicos, enfermeiros e farmacêuticos",
};

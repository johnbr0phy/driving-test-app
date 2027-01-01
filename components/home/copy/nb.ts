import type { HomeCopy } from "../homeCopy";

const account = { q: "Trenger jeg en konto?", a: "Du kan begynne uten å logge inn. Opprett en gratis konto hvis du vil lagre framgangen på flere enheter." };
const price = { q: "Hva koster det å øve?", a: "Du kan starte gratis. Premium er et engangskjøp som gir tilgang til flere spørsmål og prøver og mer detaljert statistikk." };
const studying = { q: "Hvordan bruker jeg øvingssettene?", a: "Velg et tema og les forklaringen etter hvert svar. Spørsmål du svarer feil på, dukker opp igjen. Ta en øvingsprøve for å se hvordan det går på tvers av temaene." };

export const nb: HomeCopy = {
  heroTitle: "Finn en øvingsprøve",
  findYourTest: "Finn prøven din",
  answeredThisWeek: "spørsmål besvart denne uken",
  popularThisWeek: "Populært denne uken",
  popularTests: "Populære prøver",
  allTests: (n) => `Alle ${n} prøver`,
  aboutTheTest: "Om prøven",
  aboutEachTest: "Om de enkelte prøvene",
  howItWorks: "Slik fungerer Tigertest",
  steps: [
    { label: "Trinn 1", title: "Øv på mobilen", body: "Velg et svar og les forklaringen. Oppgaver du har svart feil på, kommer tilbake." },
    { label: "Trinn 2", title: "Ta en øvingsprøve", body: "Prøv oppgaver fra flere temaer i samme prøve. Etterpå kan du gå gjennom svarene dine." },
    { label: "Trinn 3", title: "Følg framgangen din", body: "I oversikten ser du hvilke sett du har fullført og hvilke prøver du har bestått." },
  ],
  shotAlts: {
    phones: ["Matematikkoppgave til SAT på mobil", "Oppgave i operasjonsteknikk på mobil", "Øvingsoppgave for pleieassistenter på mobil"],
    desktop: "SAT-øvingsprøve på en datamaskin",
    dashboard: "Oversikt over DMV-øvingssett og prøver",
  },
  everyTest: "Alle øvingsprøver",
  testsFor: (name) => `Øvingsprøver for ${name}`,
  usExamPrompt: "Skal du flytte til USA eller ta en amerikansk prøve?",
  seeAllTests: (n) => `Se alle ${n} prøver`,
  faqTitle: "Vanlige spørsmål",
  requestTitle: "Savner du en prøve?",
  requestBody: "Fortell oss hvilken prøve du vil øve til.",
  requestCta: "Foreslå en prøve",
  usLead: (n) => `Øv til ${n} prøver, fra DMV og SAT til helse og IT. Hver oppgave har en forklaring. Du kan begynne uten konto.`,
  countryLead: (name) => `Se øvingsprøvene for ${name}. Alle svar har en forklaring. Begynn gratis uten konto.`,
  usFaqs: (n) => [
    { q: "Hva er Tigertest?", a: `Hos Tigertest kan du øve til ${n} prøver med egne spørsmål basert på offisielt materiale.` }, price, account, studying,
    { q: "Er Tigertest tilknyttet DMV?", a: "Tigertest er en uavhengig tjeneste." },
  ],
  dmv: {
    cta: "Øv til DMV-prøven", title: "Skal du ta teoriprøven i USA?", body: "Øv på spørsmål basert på håndboken for delstaten din.", about: "Om DMV-øvingen",
    questionsOnTest: (n) => `${n} spørsmål på den skriftlige prøven`, viewAll: "Se alle delstatene",
  },
  listName: (name) => `Tigertests øvingsprøver for ${name}`,
  faqs: ({ local, others = 0, inName, authority }) => [
    { q: "Hvilke prøver kan jeg øve til?", a: `Utvalget for ${inName} omfatter ${local + others === 1 ? "én lokal prøve" : `${local + others} lokale prøver`}. Du finner også internasjonale sertifiseringer på Tigertest.` }, price, account, studying,
    { q: "Hvem lager spørsmålene?", a: `Tigertest lager egne spørsmål fra offisielt materiale. Tjenesten er uavhengig av ${authority}.` },
  ],
  card: {
    questions: (n) => `${n} spørsmål`, free: "Gratis", freePlusPremium: "Gratis og Premium", answeredThisWeek: "besvart denne uken", availableIn: (names) => `Tilgjengelig på ${names}`,
  },
  search: {
    placeholder: "Søk etter en prøve eller et fag", label: "Søk i øvingsprøvene", clear: "Tøm søket", countOf: (count, total) => `${count} av ${total} prøver`,
    allFree: (n) => `${n} prøver du kan starte gratis`, noMatch: (q) => `Ingen treff på «${q}»`, noMatchHint: "Prøv navnet på prøven, faget eller organisasjonen som holder prøven.",
  },
  pills: {
    showTestsFor: "Vis prøver for", testsByCountry: "Prøver etter land", countryTests: (name) => `Prøver for ${name}`, moreCountries: "Flere land",
    saved: "Landet er lagret. Framgangen følger deg når du bytter land.", geo: (name) => `Vi viser prøver for ${name} ut fra plasseringen din. Du kan velge et annet land.`,
  },
};

export const countryNames: Record<string, string> = {
  KR: "Sør-Korea", JP: "Japan",
  US: "USA", CA: "Canada", UK: "Storbritannia", IE: "Irland", AU: "Australia", NZ: "New Zealand", IN: "India",
  PH: "Filippinene", MY: "Malaysia", SG: "Singapore", HK: "Hongkong", AE: "De forente arabiske emirater", ZA: "Sør-Afrika",
  NG: "Nigeria", KE: "Kenya", PK: "Pakistan", SA: "Saudi-Arabia", ES: "Spania", PT: "Portugal", RO: "Romania", SE: "Sverige", GR: "Hellas",
  DK: "Danmark", NO: "Norge", HU: "Ungarn", BE: "Belgia", FI: "Finland", MT: "Malta", DE: "Tyskland", IT: "Italia", FR: "Frankrike", CH: "Sveits", PL: "Polen", NL: "Nederland", AT: "Østerrike",
};

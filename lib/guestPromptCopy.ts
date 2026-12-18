import type { Language } from "@/i18n";

// Copy of the in-training sign-up step (components/GuestPromptStep). Its
// buttons come from the shared guestSave and common strings.

export type GuestPromptCopy = {
  title: string;
  body: string;
  /** Heading of the blurred list preview. */
  listTitle: string;
  /** The badge over the preview. */
  saved: string;
  later: string;
};

export const GUEST_PROMPT_COPY: Record<Language, GuestPromptCopy> = {
  en: {
    title: "Keep a list of every question you miss.",
    body: "Your account remembers what tripped you up, so you know exactly what to study before the real test.",
    listTitle: "Your missed questions",
    saved: "Saved with a free account",
    later: "Maybe later",
  },
  es: {
    title: "Guarda una lista de cada pregunta que falles.",
    body: "Tu cuenta recuerda en qué fallaste, para que sepas exactamente qué estudiar antes del examen real.",
    listTitle: "Tus preguntas falladas",
    saved: "Se guarda con una cuenta gratis",
    later: "Quizás después",
  },
  vi: {
    title: "Lưu danh sách mọi câu bạn làm sai.",
    body: "Tài khoản ghi nhớ những câu bạn làm sai, để bạn biết chính xác cần ôn gì trước kỳ thi thật.",
    listTitle: "Các câu bạn làm sai",
    saved: "Lưu với tài khoản miễn phí",
    later: "Để sau",
  },
  ko: {
    title: "틀린 문제를 모두 목록으로 모아 두세요.",
    body: "계정이 틀린 문제를 기억해 두니, 실제 시험 전에 무엇을 공부해야 할지 정확히 알 수 있어요.",
    listTitle: "내가 틀린 문제",
    saved: "무료 계정에 저장",
    later: "나중에",
  },
  zh: {
    title: "把你答错的每道题都记下来。",
    body: "账户会记住你答错的题，让你在正式考试前清楚知道该复习什么。",
    listTitle: "你的错题",
    saved: "用免费账户保存",
    later: "以后再说",
  },
  ja: {
    title: "間違えた問題をまとめて保存",
    body: "アカウントを作ると、間違えた問題が一覧に残ります。試験前にどこを復習すればいいか、すぐにわかります。",
    listTitle: "間違えた問題",
    saved: "無料登録で保存",
    later: "あとで",
  },
  de: {
    title: "Behalte jede falsch beantwortete Frage im Blick.",
    body: "Dein Konto merkt sich, was dir schwerfiel. So weißt du genau, was du vor der echten Prüfung lernen musst.",
    listTitle: "Deine falschen Antworten",
    saved: "Gespeichert mit kostenlosem Konto",
    later: "Vielleicht später",
  },
  fr: {
    title: "Garde la liste de toutes les questions que tu rates.",
    body: "Ton compte retient ce qui t'a posé problème, pour que tu saches exactement quoi réviser avant le vrai examen.",
    listTitle: "Tes questions ratées",
    saved: "Enregistrées avec un compte gratuit",
    later: "Plus tard",
  },
  it: {
    title: "Tieni un elenco di tutte le domande che sbagli.",
    body: "Il tuo account ricorda dove hai sbagliato, così sai esattamente cosa studiare prima dell'esame vero.",
    listTitle: "Le tue domande sbagliate",
    saved: "Salvate con un account gratuito",
    later: "Più tardi",
  },
  pl: {
    title: "Miej listę wszystkich pytań, na które źle odpowiadasz.",
    body: "Twoje konto pamięta, co sprawiło ci trudność, więc wiesz dokładnie, czego się uczyć przed prawdziwym egzaminem.",
    listTitle: "Twoje błędne odpowiedzi",
    saved: "Zapisane na darmowym koncie",
    later: "Może później",
  },
  nl: {
    title: "Houd een lijst bij van elke vraag die je fout hebt.",
    body: "Je account onthoudt waar je de fout in ging, zodat je precies weet wat je moet leren voor het echte examen.",
    listTitle: "Jouw foute vragen",
    saved: "Bewaard met een gratis account",
    later: "Misschien later",
  },
  pt: {
    title: "Guarda uma lista de todas as perguntas que erras.",
    body: "A tua conta lembra-se do que erraste, para saberes exatamente o que estudar antes do exame real.",
    listTitle: "As tuas perguntas erradas",
    saved: "Guardadas com uma conta gratuita",
    later: "Talvez mais tarde",
  },
  sv: {
    title: "Ha en lista över varje fråga du missar.",
    body: "Ditt konto kommer ihåg vad du hade svårt för, så att du vet exakt vad du ska plugga på före det riktiga provet.",
    listTitle: "Dina missade frågor",
    saved: "Sparas med ett gratis konto",
    later: "Kanske senare",
  },
  da: {
    title: "Få en liste over alle de spørgsmål, du svarer forkert på.",
    body: "Din konto husker, hvad der drillede dig, så du ved præcis, hvad du skal øve før den rigtige prøve.",
    listTitle: "Dine forkerte svar",
    saved: "Gemmes med en gratis konto",
    later: "Måske senere",
  },
  nb: {
    title: "Få en liste over alle spørsmålene du svarer feil på.",
    body: "Kontoen din husker hva du slet med, så du vet nøyaktig hva du må øve på før den ekte prøven.",
    listTitle: "Dine feilsvar",
    saved: "Lagres med en gratis konto",
    later: "Kanskje senere",
  },
  fi: {
    title: "Pidä listaa jokaisesta väärin menneestä kysymyksestä.",
    body: "Tilisi muistaa, mikä meni pieleen, joten tiedät tarkalleen, mitä opiskella ennen oikeaa koetta.",
    listTitle: "Väärin menneet kysymyksesi",
    saved: "Tallessa ilmaisella tilillä",
    later: "Ehkä myöhemmin",
  },
  hu: {
    title: "Legyen listád minden elrontott kérdésről.",
    body: "A fiókod megjegyzi, mi nem ment, így pontosan tudod, mit kell átnézned az igazi vizsga előtt.",
    listTitle: "Elrontott kérdéseid",
    saved: "Ingyenes fiókkal elmentve",
    later: "Talán később",
  },
  ro: {
    title: "Păstrează o listă cu toate întrebările greșite.",
    body: "Contul tău ține minte unde ai greșit, ca să știi exact ce să înveți înainte de examenul real.",
    listTitle: "Întrebările tale greșite",
    saved: "Salvate cu un cont gratuit",
    later: "Poate mai târziu",
  },
  el: {
    title: "Κράτα μια λίστα με κάθε ερώτηση που κάνεις λάθος.",
    body: "Ο λογαριασμός σου θυμάται τι σε δυσκόλεψε, ώστε να ξέρεις ακριβώς τι να διαβάσεις πριν από την πραγματική εξέταση.",
    listTitle: "Οι λάθος ερωτήσεις σου",
    saved: "Αποθηκεύονται με δωρεάν λογαριασμό",
    later: "Ίσως αργότερα",
  },
};

import type { Language } from "@/i18n";

// One set of Stats labels shared by the three exam engines. The chosen
// question language comes from the dashboard, never from the IP country.
export const prepCopy: Record<Language, {
  title: string;
  detail: string;
  scoreNote: string;
  quick: string;
  tomorrow: string;
  week: string;
  preview: string;
  questions: string;
  retry: string;
}> = {
  en: { title: "Last-Minute Prep", detail: "Review missed questions, weak topics and common mistakes.", scoreNote: "Your scores stay the same.", quick: "I have 15 minutes", tomorrow: "My exam is tomorrow", week: "My exam is this week", preview: "Try 5 questions free", questions: "questions", retry: "Retry my mistakes" },
  es: { title: "Repaso de última hora", detail: "Repasa tus fallos, temas difíciles y errores frecuentes.", scoreNote: "Tus notas no cambian.", quick: "Tengo 15 minutos", tomorrow: "Mi examen es mañana", week: "Mi examen es esta semana", preview: "Prueba 5 preguntas gratis", questions: "preguntas", retry: "Reintentar mis fallos" },
  vi: { title: "Ôn thi phút chót", detail: "Ôn câu sai, chủ đề còn yếu và lỗi thường gặp.", scoreNote: "Điểm của bạn không thay đổi.", quick: "Tôi có 15 phút", tomorrow: "Mai tôi thi", week: "Tuần này tôi thi", preview: "Thử miễn phí 5 câu", questions: "câu hỏi", retry: "Làm lại các câu sai" },
  ko: { title: "막판 시험 준비", detail: "틀린 문제, 약한 주제, 자주 하는 실수를 복습하세요.", scoreNote: "점수는 바뀌지 않습니다.", quick: "15분 있어요", tomorrow: "내일 시험이에요", week: "이번 주에 시험이 있어요", preview: "5문제 무료 체험", questions: "문제", retry: "틀린 문제 다시 풀기" },
  zh: { title: "考前冲刺", detail: "复习错题、薄弱知识点和常见错误。", scoreNote: "已有成绩不会改变。", quick: "我有15分钟", tomorrow: "明天考试", week: "本周考试", preview: "免费试做5题", questions: "题", retry: "重做错题" },
  de: { title: "Kurz vor der Prüfung", detail: "Übe falsche Antworten, Schwachstellen und häufige Fehler.", scoreNote: "Dein Ergebnis bleibt gleich.", quick: "Ich habe 15 Minuten", tomorrow: "Meine Prüfung ist morgen", week: "Meine Prüfung ist diese Woche", preview: "5 Fragen kostenlos testen", questions: "Fragen", retry: "Fehler wiederholen" },
  fr: { title: "Révision de dernière minute", detail: "Revois tes erreurs, tes points faibles et les erreurs fréquentes.", scoreNote: "Tes scores restent inchangés.", quick: "J'ai 15 minutes", tomorrow: "Mon examen est demain", week: "Mon examen est cette semaine", preview: "Essaye 5 questions gratuites", questions: "questions", retry: "Revoir mes erreurs" },
  it: { title: "Ripasso finale", detail: "Ripassa le tue risposte sbagliate, i punti deboli e gli errori comuni.", scoreNote: "I punteggi non cambiano.", quick: "Ho 15 minuti", tomorrow: "Ho l'esame domani", week: "Ho l'esame questa settimana", preview: "Prova 5 domande gratis", questions: "domande", retry: "Riprova le domande sbagliate" },
  pl: { title: "Powtórka w ostatniej chwili", detail: "Powtórz błędne odpowiedzi, trudne tematy i częste błędy.", scoreNote: "Wyniki pozostaną bez zmian.", quick: "Mam 15 minut", tomorrow: "Egzamin mam jutro", week: "Egzamin mam w tym tygodniu", preview: "Wypróbuj 5 pytań za darmo", questions: "pytań", retry: "Powtórz błędne odpowiedzi" },
  nl: { title: "Laatste voorbereiding", detail: "Oefen je fouten, zwakke onderwerpen en veelgemaakte fouten.", scoreNote: "Je scores blijven gelijk.", quick: "Ik heb 15 minuten", tomorrow: "Mijn examen is morgen", week: "Mijn examen is deze week", preview: "Probeer 5 vragen gratis", questions: "vragen", retry: "Mijn fouten opnieuw oefenen" },
  pt: { title: "Revisão de última hora", detail: "Revise respostas erradas, pontos fracos e erros comuns.", scoreNote: "Suas notas não mudam.", quick: "Tenho 15 minutos", tomorrow: "Minha prova é amanhã", week: "Minha prova é esta semana", preview: "Teste 5 perguntas grátis", questions: "perguntas", retry: "Refazer as que errei" },
  sv: { title: "Repetition i sista minuten", detail: "Öva på missade frågor, svaga områden och vanliga fel.", scoreNote: "Poängen ändras inte.", quick: "Jag har 15 minuter", tomorrow: "Mitt prov är i morgon", week: "Mitt prov är denna vecka", preview: "Prova 5 frågor gratis", questions: "frågor", retry: "Gör om det jag missade" },
  da: { title: "Sidste forberedelse", detail: "Øv forkerte svar, svære emner og almindelige fejl.", scoreNote: "Din score ændres ikke.", quick: "Jeg har 15 minutter", tomorrow: "Min prøve er i morgen", week: "Min prøve er i denne uge", preview: "Prøv 5 spørgsmål gratis", questions: "spørgsmål", retry: "Prøv mine fejl igen" },
  nb: { title: "Siste gjennomgang", detail: "Øv på feil svar, svake områder og vanlige feil.", scoreNote: "Poengsummen endres ikke.", quick: "Jeg har 15 minutter", tomorrow: "Jeg har prøve i morgen", week: "Jeg har prøve denne uken", preview: "Prøv 5 spørsmål gratis", questions: "spørsmål", retry: "Prøv feilene mine igjen" },
  fi: { title: "Viime hetken kertaus", detail: "Kertaa virheesi, vaikeat aiheet ja yleiset virheet.", scoreNote: "Pisteesi eivät muutu.", quick: "Minulla on 15 minuuttia", tomorrow: "Kokeeni on huomenna", week: "Kokeeni on tällä viikolla", preview: "Kokeile 5 kysymystä ilmaiseksi", questions: "kysymystä", retry: "Yritä virheitä uudelleen" },
  hu: { title: "Utolsó pillanatos gyakorlás", detail: "Gyakorold a hibás válaszokat, a nehéz témákat és a gyakori hibákat.", scoreNote: "A pontszámod nem változik.", quick: "15 percem van", tomorrow: "Holnap vizsgázom", week: "A héten vizsgázom", preview: "Próbálj ki 5 kérdést ingyen", questions: "kérdés", retry: "Hibás válaszok újra" },
  ro: { title: "Recapitulare rapidă", detail: "Repetă întrebările greșite, temele dificile și greșelile frecvente.", scoreNote: "Scorurile rămân neschimbate.", quick: "Am 15 minute", tomorrow: "Am examen mâine", week: "Am examen săptămâna aceasta", preview: "Încearcă gratuit 5 întrebări", questions: "întrebări", retry: "Reiau greșelile" },
  el: { title: "Επανάληψη τελευταίας στιγμής", detail: "Δες τις λάθος απαντήσεις, τα αδύνατα σημεία και τα συχνά λάθη.", scoreNote: "Οι βαθμολογίες δεν αλλάζουν.", quick: "Έχω 15 λεπτά", tomorrow: "Δίνω εξετάσεις αύριο", week: "Δίνω εξετάσεις αυτή την εβδομάδα", preview: "Δοκίμασε 5 ερωτήσεις δωρεάν", questions: "ερωτήσεις", retry: "Νέα προσπάθεια στα λάθη" },
};

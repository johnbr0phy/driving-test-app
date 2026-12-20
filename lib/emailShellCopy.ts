import type { Language } from "@/i18n";

// The exam name and logo are already printed above the heading. In localized
// messages leave the decorative tiger's alt empty to avoid repeating them.
type ShellCopy = { next: string; reason: string; unsubscribe: string };
export const emailShellCopy: Record<Language, ShellCopy> = {
  en: { next: "YOUR NEXT STUDY STEP", reason: "You receive study emails because you chose to hear from Tigertest.", unsubscribe: "Unsubscribe" },
  es: { next: "TU PRÓXIMO PASO", reason: "Recibes estos correos de estudio porque te suscribiste a los mensajes de Tigertest.", unsubscribe: "Cancelar la suscripción" },
  vi: { next: "BƯỚC HỌC TIẾP THEO", reason: "Bạn nhận được email học tập vì đã đăng ký nhận tin từ Tigertest.", unsubscribe: "Hủy đăng ký" },
  ko: { next: "다음 학습 단계", reason: "Tigertest의 학습 이메일 수신에 동의하셔서 이 메일을 보내드립니다.", unsubscribe: "수신 거부" },
  zh: { next: "下一步学习计划", reason: "你订阅了 Tigertest 的学习邮件，因此收到了这封邮件。", unsubscribe: "取消订阅" },
  de: { next: "DEIN NÄCHSTER LERNSCHRITT", reason: "Du erhältst diese Lerntipps, weil du dich für E-Mails von Tigertest angemeldet hast.", unsubscribe: "Abmelden" },
  fr: { next: "PROCHAINE ÉTAPE", reason: "Vous recevez ces conseils de révision car vous avez choisi de recevoir des e-mails de Tigertest.", unsubscribe: "Se désabonner" },
  it: { next: "IL PROSSIMO PASSO", reason: "Ricevi queste email di studio perché hai scelto di ricevere messaggi da Tigertest.", unsubscribe: "Annulla l'iscrizione" },
  pl: { next: "KOLEJNY KROK W NAUCE", reason: "Otrzymujesz te wiadomości o nauce zgodnie z wyrażoną zgodą na e-maile od Tigertest.", unsubscribe: "Wypisz się" },
  nl: { next: "JE VOLGENDE STAP", reason: "Je ontvangt deze studietips omdat je je hebt aangemeld voor e-mails van Tigertest.", unsubscribe: "Afmelden" },
  pt: { next: "PRÓXIMO PASSO", reason: "Recebe estas dicas de estudo porque optou por receber emails do Tigertest.", unsubscribe: "Cancelar subscrição" },
  sv: { next: "NÄSTA STEG I DINA STUDIER", reason: "Du får de här studietipsen eftersom du har valt att få mejl från Tigertest.", unsubscribe: "Avsluta prenumerationen" },
  da: { next: "DIT NÆSTE SKRIDT", reason: "Du får disse studietips, fordi du har tilmeldt dig mails fra Tigertest.", unsubscribe: "Afmeld" },
  ja: { next: "次の学習ステップ", reason: "Tigertest の学習メールの受信を希望された方にお送りしています。", unsubscribe: "配信停止" },
  nb: { next: "DITT NESTE STEG", reason: "Du får disse studietipsene fordi du har valgt å motta e-post fra Tigertest.", unsubscribe: "Meld deg av" },
  fi: { next: "SEURAAVA VAIHE", reason: "Saat näitä opiskeluvinkkejä, koska tilasit Tigertestin sähköpostiviestit.", unsubscribe: "Peru tilaus" },
  hu: { next: "A KÖVETKEZŐ LÉPÉS", reason: "Azért kapsz tanulási tippeket, mert feliratkoztál a Tigertest e-mailjeire.", unsubscribe: "Leiratkozás" },
  ro: { next: "URMĂTORUL PAS", reason: "Primești aceste sfaturi de studiu pentru că ai ales să primești e-mailuri de la Tigertest.", unsubscribe: "Dezabonare" },
  el: { next: "ΤΟ ΕΠΟΜΕΝΟ ΒΗΜΑ", reason: "Λαμβάνεις αυτές τις συμβουλές μελέτης επειδή επέλεξες να λαμβάνεις email από το Tigertest.", unsubscribe: "Διαγραφή από τη λίστα" },
};

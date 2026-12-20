import type { Language } from "@/i18n";

interface UnsubscribeCopy {
  loading: string;
  done: string;
  pass: string;
  yes: string;
  notYet: string;
  congrats: string;
  celebrate: string;
  tweet: string;
  share: string;
  request: string;
  note: string;
  back: string;
  error: string;
  invalid: string;
  retry: string;
  home: string;
}

// The optional exam name from older links is an English phrase. Use it only
// in the English prompts so the other languages don't inherit English text.
export const unsubscribeCopy: Record<Language, UnsubscribeCopy> = {
  en: {
    loading: "Unsubscribing...", done: "You won't receive any more study emails", pass: "Did you pass your {test}?",
    yes: "Yes, I passed!", notYet: "Not yet, just unsubscribing",
    congrats: "Congratulations!", celebrate: "Go celebrate. You earned it.",
    tweet: "I just passed my {test}! 🎉 I practiced with Tigertest.", share: "Share the win",
    request: "What test should we add next?",
    note: "Good luck with your test!", back: "Back to Tigertest",
    error: "Something went wrong", invalid: "This link is invalid. Please use the link in your email.",
    retry: "We couldn't unsubscribe you. Please try again later.", home: "Go home",
  },
  es: {
    loading: "Cancelando la suscripción...", done: "Ya no recibirás correos de estudio", pass: "¿Aprobaste el examen?",
    yes: "¡Sí, aprobé!", notYet: "Todavía no, solo quiero cancelar la suscripción",
    congrats: "¡Enhorabuena!", celebrate: "¡Celébralo, te lo has ganado!",
    tweet: "¡Aprobé el examen! 🎉 Practiqué con Tigertest.", share: "Compartir mi logro",
    request: "¿Qué examen quieres que añadamos?",
    note: "¡Suerte en el examen!", back: "Volver a Tigertest",
    error: "Algo salió mal", invalid: "Este enlace no es válido. Usa el que recibiste por correo.",
    retry: "No pudimos cancelar la suscripción. Inténtalo de nuevo más tarde.", home: "Ir al inicio",
  },
  vi: {
    loading: "Đang hủy đăng ký...", done: "Bạn sẽ không nhận thêm email ôn tập", pass: "Bạn đã thi đỗ chưa?",
    yes: "Mình thi đỗ rồi!", notYet: "Chưa, mình chỉ muốn ngừng nhận email",
    congrats: "Chúc mừng bạn!", celebrate: "Hãy ăn mừng thành quả của bạn nhé!",
    tweet: "Mình đã thi đỗ rồi! 🎉 Mình đã ôn thi cùng Tigertest.", share: "Chia sẻ tin vui",
    request: "Bạn muốn chúng tôi bổ sung bài thi nào tiếp theo?",
    note: "Chúc bạn thi tốt!", back: "Quay lại Tigertest",
    error: "Đã xảy ra lỗi", invalid: "Liên kết không hợp lệ. Hãy dùng liên kết trong email của bạn.",
    retry: "Chúng tôi chưa thể hủy đăng ký cho bạn. Vui lòng thử lại sau.", home: "Về trang chủ",
  },
  ko: {
    loading: "구독 취소 중...", done: "앞으로 학습 관련 이메일을 보내지 않습니다", pass: "시험에 합격하셨나요?",
    yes: "네, 합격했어요!", notYet: "아직이요. 구독만 취소할게요",
    congrats: "축하합니다!", celebrate: "그동안 노력한 결실을 마음껏 즐기세요!",
    tweet: "시험에 합격했어요! 🎉 Tigertest로 공부했어요.", share: "합격 소식 공유하기",
    request: "다음에는 어떤 시험을 추가하면 좋을까요?",
    note: "시험에서 좋은 결과가 있기를 바랍니다!", back: "Tigertest로 돌아가기",
    error: "문제가 발생했습니다", invalid: "유효하지 않은 링크입니다. 이메일에 있는 링크를 이용해 주세요.",
    retry: "구독을 취소하지 못했습니다. 나중에 다시 시도해 주세요.", home: "홈으로",
  },
  zh: {
    loading: "正在退订...", done: "你将不再收到学习邮件", pass: "你通过考试了吗？",
    yes: "是的，我通过了！", notYet: "还没有，我只想退订",
    congrats: "恭喜你！", celebrate: "你的努力有了回报，好好庆祝一下吧！",
    tweet: "我通过考试了！🎉 我用 Tigertest 备考。", share: "分享好消息",
    request: "你希望我们接下来添加哪项考试？",
    note: "祝你考试顺利！", back: "返回 Tigertest",
    error: "出了点问题", invalid: "此链接无效。请使用邮件中的链接。",
    retry: "未能退订，请稍后再试。", home: "返回首页",
  },
  de: {
    loading: "Abmeldung läuft...", done: "Du bekommst keine Lernmails mehr", pass: "Hast du deine Prüfung bestanden?",
    yes: "Ja, ich habe bestanden!", notYet: "Noch nicht, ich möchte mich nur abmelden",
    congrats: "Herzlichen Glückwunsch!", celebrate: "Feiere deinen Erfolg. Du hast es dir verdient!",
    tweet: "Ich habe meine Prüfung bestanden! 🎉 Ich habe mit Tigertest geübt.", share: "Erfolg teilen",
    request: "Welche Prüfung sollen wir als Nächstes hinzufügen?",
    note: "Viel Erfolg bei deiner Prüfung!", back: "Zurück zu Tigertest",
    error: "Etwas ist schiefgegangen", invalid: "Dieser Link ist ungültig. Nutze den Link aus deiner E-Mail.",
    retry: "Deine Abmeldung hat nicht geklappt. Versuche es später noch einmal.", home: "Zur Startseite",
  },
  fr: {
    loading: "Désabonnement en cours...", done: "Vous ne recevrez plus d'e-mails de révision", pass: "Avez-vous réussi votre examen ?",
    yes: "Oui, j'ai réussi !", notYet: "Pas encore, je veux juste me désabonner",
    congrats: "Félicitations !", celebrate: "Fêtez votre réussite, vous l'avez bien mérité !",
    tweet: "J'ai réussi mon examen ! 🎉 J'ai révisé avec Tigertest.", share: "Partager la bonne nouvelle",
    request: "Quel examen devrions-nous ajouter ensuite ?",
    note: "Bonne chance pour votre examen !", back: "Retour à Tigertest",
    error: "Une erreur est survenue", invalid: "Ce lien est invalide. Utilisez celui qui figure dans votre e-mail.",
    retry: "Le désabonnement a échoué. Veuillez réessayer plus tard.", home: "Retour à l'accueil",
  },
  it: {
    loading: "Annullamento in corso...", done: "Non riceverai più email di studio", pass: "Hai superato l'esame?",
    yes: "Sì, ce l'ho fatta!", notYet: "Non ancora, voglio solo annullare l'iscrizione",
    congrats: "Congratulazioni!", celebrate: "Festeggia il tuo successo. Te lo meriti!",
    tweet: "Ho superato l'esame! 🎉 Ho studiato con Tigertest.", share: "Condividi la bella notizia",
    request: "Quale esame dovremmo aggiungere?",
    note: "In bocca al lupo per l'esame!", back: "Torna a Tigertest",
    error: "Qualcosa è andato storto", invalid: "Questo link non è valido. Usa quello nell'email.",
    retry: "Non siamo riusciti ad annullare l'iscrizione. Riprova più tardi.", home: "Torna alla pagina iniziale",
  },
  pl: {
    loading: "Trwa wypisywanie...", done: "Nie będziesz już otrzymywać wiadomości o nauce", pass: "Czy udało Ci się zdać egzamin?",
    yes: "Tak, udało się!", notYet: "Jeszcze nie, chcę tylko zrezygnować z wiadomości",
    congrats: "Gratulacje!", celebrate: "Świętuj swój sukces. Należy Ci się!",
    tweet: "Egzamin zdany! 🎉 W przygotowaniach pomógł mi Tigertest.", share: "Podziel się sukcesem",
    request: "Jaki egzamin powinniśmy dodać jako następny?",
    note: "Powodzenia na egzaminie!", back: "Wróć do Tigertest",
    error: "Coś poszło nie tak", invalid: "Ten link jest nieprawidłowy. Użyj linku z wiadomości e-mail.",
    retry: "Nie udało się anulować subskrypcji. Spróbuj ponownie później.", home: "Strona główna",
  },
  nl: {
    loading: "Bezig met afmelden...", done: "Je ontvangt geen oefenmails meer", pass: "Ben je geslaagd voor je examen?",
    yes: "Ja, ik ben geslaagd!", notYet: "Nog niet, ik wil me alleen afmelden",
    congrats: "Gefeliciteerd!", celebrate: "Vier je succes. Je hebt het verdiend!",
    tweet: "Ik ben geslaagd voor mijn examen! 🎉 Ik heb geoefend met Tigertest.", share: "Deel het goede nieuws",
    request: "Welk examen moeten we hierna toevoegen?",
    note: "Veel succes met je examen!", back: "Terug naar Tigertest",
    error: "Er ging iets mis", invalid: "Deze link is ongeldig. Gebruik de link in je e-mail.",
    retry: "Afmelden is niet gelukt. Probeer het later opnieuw.", home: "Naar de startpagina",
  },
  pt: {
    loading: "A cancelar a subscrição...", done: "Não vais receber mais emails de estudo", pass: "Passaste no exame?",
    yes: "Sim, passei!", notYet: "Ainda não, só quero cancelar a subscrição",
    congrats: "Parabéns!", celebrate: "Celebra a tua conquista. Mereces!",
    tweet: "Passei no exame! 🎉 Estudei com o Tigertest.", share: "Partilhar a boa notícia",
    request: "Que exame devemos acrescentar a seguir?",
    note: "Boa sorte no exame!", back: "Voltar ao Tigertest",
    error: "Algo correu mal", invalid: "Esta ligação não é válida. Usa a ligação que recebeste por email.",
    retry: "Não foi possível cancelar a subscrição. Tenta novamente mais tarde.", home: "Página inicial",
  },
  sv: {
    loading: "Avslutar prenumerationen...", done: "Du får inga fler mejl om övningar", pass: "Klarade du provet?",
    yes: "Ja, jag klarade det!", notYet: "Inte än, jag vill bara avsluta prenumerationen",
    congrats: "Grattis!", celebrate: "Fira din framgång. Det har du förtjänat!",
    tweet: "Jag klarade provet! 🎉 Jag övade med Tigertest.", share: "Dela den glada nyheten",
    request: "Vilket prov ska vi lägga till härnäst?",
    note: "Lycka till på provet!", back: "Tillbaka till Tigertest",
    error: "Något gick fel", invalid: "Länken är ogiltig. Använd länken i ditt mejl.",
    retry: "Det gick inte att avsluta prenumerationen. Försök igen senare.", home: "Till startsidan",
  },
  da: {
    loading: "Afmelder...", done: "Du får ikke flere mails om øvelser", pass: "Bestod du prøven?",
    yes: "Ja, jeg bestod!", notYet: "Ikke endnu, jeg vil bare afmelde mig",
    congrats: "Tillykke!", celebrate: "Fejr din succes. Det har du fortjent!",
    tweet: "Jeg bestod prøven! 🎉 Jeg øvede mig med Tigertest.", share: "Del den gode nyhed",
    request: "Hvilken prøve skal vi tilføje næste gang?",
    note: "Held og lykke med prøven!", back: "Tilbage til Tigertest",
    error: "Noget gik galt", invalid: "Linket er ugyldigt. Brug linket i din mail.",
    retry: "Vi kunne ikke afmelde dig. Prøv igen senere.", home: "Til forsiden",
  },
  ja: {
    loading: "配信を停止しています...", done: "今後、学習に関するメールは届きません", pass: "試験に合格しましたか？",
    yes: "はい、合格しました！", notYet: "まだです。配信停止だけで結構です",
    congrats: "合格おめでとうございます！", celebrate: "努力が実りましたね。今日はお祝いしましょう！",
    tweet: "試験に合格しました！🎉 Tigertest で勉強しました。", share: "合格を知らせる",
    request: "次に追加してほしい試験は何ですか？",
    note: "試験の合格を祈っています！", back: "Tigertest に戻る",
    error: "エラーが発生しました", invalid: "このリンクは無効です。メール内のリンクをご利用ください。",
    retry: "配信を停止できませんでした。しばらくしてからもう一度お試しください。", home: "ホームに戻る",
  },
  nb: {
    loading: "Melder deg av...", done: "Du får ikke flere e-poster om øving", pass: "Bestod du prøven?",
    yes: "Ja, jeg bestod!", notYet: "Ikke ennå, jeg vil bare melde meg av",
    congrats: "Gratulerer!", celebrate: "Feir det du har fått til. Det har du fortjent!",
    tweet: "Jeg bestod prøven! 🎉 Jeg øvde med Tigertest.", share: "Del den gode nyheten",
    request: "Hvilken prøve bør vi legge til neste gang?",
    note: "Lykke til på prøven!", back: "Tilbake til Tigertest",
    error: "Noe gikk galt", invalid: "Denne lenken er ugyldig. Bruk lenken i e-posten din.",
    retry: "Vi kunne ikke melde deg av. Prøv igjen senere.", home: "Til forsiden",
  },
  fi: {
    loading: "Perutaan tilausta...", done: "Et saa enää harjoitteluun liittyviä sähköposteja", pass: "Läpäisitkö kokeen?",
    yes: "Kyllä, pääsin läpi!", notYet: "En vielä, haluan vain perua tilauksen",
    congrats: "Onneksi olkoon!", celebrate: "Nyt on syytä juhlaan. Olet ansainnut sen!",
    tweet: "Pääsin kokeesta läpi! 🎉 Harjoittelin Tigertestin avulla.", share: "Jaa ilouutinen",
    request: "Minkä kokeen haluaisit meidän lisäävän seuraavaksi?",
    note: "Onnea kokeeseen!", back: "Takaisin Tigertestiin",
    error: "Jokin meni pieleen", invalid: "Linkki ei kelpaa. Käytä sähköpostissa olevaa linkkiä.",
    retry: "Tilauksen peruminen epäonnistui. Yritä myöhemmin uudelleen.", home: "Etusivulle",
  },
  hu: {
    loading: "Leiratkozás folyamatban...", done: "Több tanulással kapcsolatos e-mailt nem küldünk", pass: "Sikerült a vizsgád?",
    yes: "Igen, sikerült!", notYet: "Még nem, csak le szeretnék iratkozni",
    congrats: "Gratulálunk!", celebrate: "Ünnepeld meg a sikered, megérdemled!",
    tweet: "Sikerült a vizsgám! 🎉 A Tigertest segítségével készültem fel.", share: "Megosztom az örömhírt",
    request: "Melyik vizsgát adjuk hozzá legközelebb?",
    note: "Sok sikert a vizsgához!", back: "Vissza a Tigertestre",
    error: "Hiba történt", invalid: "Ez a hivatkozás érvénytelen. Használd az e-mailben kapott hivatkozást.",
    retry: "Nem sikerült leiratkozni. Próbáld újra később.", home: "Vissza a főoldalra",
  },
  ro: {
    loading: "Se procesează dezabonarea...", done: "Nu vei mai primi e-mailuri de studiu", pass: "Ai promovat examenul?",
    yes: "Da, am reușit!", notYet: "Încă nu, vreau doar să mă dezabonez",
    congrats: "Felicitări!", celebrate: "Sărbătorește reușita. O meriți!",
    tweet: "Am promovat examenul! 🎉 M-am pregătit cu Tigertest.", share: "Distribuie vestea bună",
    request: "Ce examen să adăugăm în continuare?",
    note: "Mult succes la examen!", back: "Înapoi la Tigertest",
    error: "Ceva nu a mers bine", invalid: "Acest link nu este valid. Folosește linkul din e-mail.",
    retry: "Nu am putut procesa dezabonarea. Încearcă din nou mai târziu.", home: "Pagina principală",
  },
  el: {
    loading: "Διακόπτεται η αποστολή email...", done: "Δεν θα λαμβάνεις πλέον email μελέτης", pass: "Πέρασες τις εξετάσεις;",
    yes: "Ναι, πέρασα!", notYet: "Όχι ακόμα, θέλω απλώς να σταματήσουν τα email",
    congrats: "Συγχαρητήρια!", celebrate: "Γιόρτασε την επιτυχία σου. Το αξίζεις!",
    tweet: "Πέρασα τις εξετάσεις! 🎉 Προετοιμάστηκα με το Tigertest.", share: "Μοιράσου τα καλά νέα",
    request: "Ποιες εξετάσεις να προσθέσουμε στη συνέχεια;",
    note: "Καλή επιτυχία στις εξετάσεις!", back: "Επιστροφή στο Tigertest",
    error: "Κάτι πήγε στραβά", invalid: "Ο σύνδεσμος δεν είναι έγκυρος. Χρησιμοποίησε τον σύνδεσμο στο email σου.",
    retry: "Δεν ήταν δυνατή η διακοπή των email. Δοκίμασε ξανά αργότερα.", home: "Αρχική σελίδα",
  },
};

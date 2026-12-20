import type { Language } from "@/i18n";
import { emailLanguage } from "@/lib/emailLanguage";

type GiftGreeting = Record<"christmas" | "reyes" | "lunar-new-year" | "eid" | "hari-raya" | "diwali" | "birthday" | "graduation" | "good-luck", string>;

interface GiftCopy {
  alt: string;
  gift: string;
  from: (name: string) => string;
  greeting: GiftGreeting;
  benefits: string;
  unlocks: [string, string, string, string, string];
  claim: string;
  redeem: string;
  code: string;
  thanks: string;
  checkout: (email: string) => string;
  receipt: string;
  paid: string;
  now: string;
  later: string;
  keep: string;
  decline: string;
  refund: string;
  why: string;
  refundTime: string;
  give: string;
  who: string;
  pitch: string;
  send: string;
  resume: string;
}

// English uses the original /gift wording. The December holiday greeting is
// deliberately inclusive in every language, regardless of the old calendar id.
export function giftEmailCopy(lang: unknown): GiftCopy | null {
  const key = emailLanguage(lang);
  return key === "en" ? null : copy[key];
}

export function giftGreeting(t: GiftCopy, id?: string | null): string {
  return id && Object.hasOwn(t.greeting, id) ? t.greeting[id as keyof GiftGreeting] : "";
}

const copy: Record<Exclude<Language, "en">, GiftCopy> = {
  es: {
    alt: "El tigre de Tigertest con un regalo", gift: "Un regalo para ti", from: n => `${n} te ha regalado Tigertest Premium`,
    greeting: { christmas: "¡Felices fiestas!", reyes: "¡Feliz Día de Reyes!", "lunar-new-year": "¡Feliz Año Nuevo lunar!", eid: "¡Feliz Eid!", "hari-raya": "¡Feliz Hari Raya!", diwali: "¡Feliz Diwali!", birthday: "¡Feliz cumpleaños!", graduation: "¡Enhorabuena por tu graduación!", "good-luck": "¡Mucha suerte en el examen!" },
    benefits: "Qué incluye Premium",
    unlocks: ["Más series de ejercicios y simulacros", "Exámenes cronometrados cuando estén disponibles", "Estadísticas completas de aciertos por pregunta y errores frecuentes", "Acceso completo a más de 600 exámenes", "Un solo pago, sin suscripción. El acceso es para siempre."],
    claim: "Canjear mi regalo", redeem: "Pulsa el botón e inicia sesión o crea una cuenta gratis. Podrás usar Premium en todos los dispositivos con esa cuenta. El regalo no caduca. También puedes introducir el código en", code: "Código de regalo", thanks: "Gracias,",
    checkout: e => `Enviaremos el enlace para canjear Tigertest Premium a ${e}.`,
    receipt: "Confirmación del regalo de Tigertest Premium", paid: "Gracias por tu compra. Tu regalo ya está pagado.",
    now: "Estamos enviando un correo con tu mensaje y un enlace para canjear el regalo.", later: "Enviaremos un correo con tu mensaje y un enlace para canjear el regalo hacia las 8 de la mañana, hora local, el día que elegiste.",
    keep: "También puedes entregar el código en una tarjeta. Cualquiera que lo tenga puede canjearlo una sola vez. Compártelo solo con quien reciba el regalo.",
    decline: "Si ya tiene Premium, puede rechazar el regalo y te devolveremos el dinero. Si tienes dudas, responde a este correo.",
    refund: "Te hemos reembolsado el regalo", why: "La persona ya tenía Premium y rechazó el regalo. Te hemos reembolsado el importe íntegro.",
    refundTime: "El abono suele aparecer en la tarjeta con la que pagaste en un plazo de 5 a 10 días laborables.",
    give: "Regala Tigertest Premium", who: "¿Conoces a alguien que esté preparando un examen?", pitch: "Ayúdale a practicar. Elige el día de entrega y añade un mensaje personal.", send: "Enviar un regalo", resume: "Gracias por estudiar con Tigertest. Puedes retomar tus ejercicios donde los dejaste.",
  },
  vi: {
    alt: "Hổ Tigertest cầm quà", gift: "Quà dành cho bạn", from: n => `${n} đã tặng bạn Tigertest Premium`,
    greeting: { christmas: "Chúc bạn có một mùa lễ vui vẻ!", reyes: "Mừng lễ Ba Vua!", "lunar-new-year": "Chúc mừng năm mới âm lịch!", eid: "Chúc mừng lễ Eid!", "hari-raya": "Chúc mừng lễ Hari Raya!", diwali: "Chúc mừng lễ Diwali!", birthday: "Chúc mừng sinh nhật!", graduation: "Chúc mừng bạn tốt nghiệp!", "good-luck": "Chúc bạn thi tốt!" },
    benefits: "Quyền lợi Premium",
    unlocks: ["Thêm bộ bài tập và đề thi thử", "Thi thử có tính giờ nếu kỳ thi hỗ trợ", "Thống kê đầy đủ về tỷ lệ đúng từng câu và lỗi hay mắc", "Truy cập đầy đủ hơn 600 kỳ thi", "Thanh toán một lần, dùng mãi mãi. Không mất phí định kỳ."],
    claim: "Nhận quà", redeem: "Nhấn nút rồi đăng nhập hoặc tạo tài khoản miễn phí. Bạn dùng được Premium trên mọi thiết bị đăng nhập bằng tài khoản đó. Quà không hết hạn. Bạn cũng có thể nhập mã tại", code: "Mã quà tặng", thanks: "Cảm ơn bạn,",
    checkout: e => `Chúng tôi sẽ gửi liên kết nhận quà Tigertest Premium đến ${e}.`,
    receipt: "Xác nhận quà tặng Tigertest Premium", paid: "Cảm ơn bạn đã thanh toán quà tặng.",
    now: "Chúng tôi đang gửi email kèm lời nhắn của bạn và liên kết nhận quà.", later: "Chúng tôi sẽ gửi email kèm lời nhắn và liên kết nhận quà vào khoảng 8 giờ sáng theo giờ của bạn trong ngày bạn chọn.",
    keep: "Bạn cũng có thể viết mã lên thiệp. Ai có mã đều có thể nhận quà một lần, vì vậy chỉ chia sẻ với người nhận.",
    decline: "Nếu đã có Premium, người nhận có thể từ chối quà và chúng tôi sẽ hoàn tiền cho bạn. Nếu có thắc mắc, hãy trả lời email này.",
    refund: "Đã hoàn tiền quà tặng", why: "Người nhận đã có Premium nên từ chối quà. Chúng tôi đã hoàn lại toàn bộ số tiền cho bạn.",
    refundTime: "Tiền thường về thẻ bạn dùng để thanh toán trong vòng 5 đến 10 ngày làm việc.",
    give: "Tặng Tigertest Premium", who: "Bạn có người quen đang ôn thi?", pitch: "Giúp họ luyện tập thêm. Chọn ngày gửi và viết lời nhắn của riêng bạn.", send: "Gửi quà", resume: "Cảm ơn bạn đã học cùng Tigertest. Bạn có thể tiếp tục từ chỗ đã dừng.",
  },
  ko: {
    alt: "선물을 든 Tigertest 호랑이", gift: "선물이 도착했어요", from: n => `${n}님이 Tigertest Premium을 선물했어요`,
    greeting: { christmas: "즐거운 연말 보내세요!", reyes: "즐거운 동방박사의 날 보내세요!", "lunar-new-year": "새해 복 많이 받으세요!", eid: "즐거운 이드 보내세요!", "hari-raya": "즐거운 하리 라야 보내세요!", diwali: "즐거운 디왈리 보내세요!", birthday: "생일 축하해요!", graduation: "졸업 축하해요!", "good-luck": "시험 잘 보세요!" },
    benefits: "Premium 혜택",
    unlocks: ["추가 연습 문제 세트와 모의고사", "지원되는 시험의 시간제한 모의고사", "문항별 정답률과 반복되는 오답에 관한 상세 통계", "600개가 넘는 시험의 모든 콘텐츠 이용", "구독 없이 한 번 결제하면 계속 이용할 수 있어요."],
    claim: "선물 받기", redeem: "버튼을 누르고 로그인하거나 무료 계정을 만드세요. 이 계정으로 로그인한 모든 기기에서 Premium을 이용할 수 있어요. 선물에는 유효기간이 없어요. 다음 주소에서 코드를 직접 입력해도 돼요.", code: "선물 코드", thanks: "감사합니다.",
    checkout: e => `Tigertest Premium 선물 수령 링크를 ${e} 주소로 보내 드려요.`,
    receipt: "Tigertest Premium 선물 결제 확인", paid: "감사합니다. 선물 결제가 완료됐어요.",
    now: "메시지와 선물 수령 링크가 담긴 이메일을 보내고 있어요.", later: "선택한 날짜에 구매자 현지 시각으로 오전 8시쯤 메시지와 선물 수령 링크를 이메일로 보내 드려요.",
    keep: "카드에 코드를 적어서 전해도 돼요. 코드만 있으면 누구나 한 번 선물을 받을 수 있으니 받는 분과만 공유하세요.",
    decline: "이미 Premium을 이용 중인 분이 선물을 거절하면 환불해 드려요. 궁금한 점은 이 메일에 답장해 주세요.",
    refund: "선물 결제 금액을 환불했어요", why: "받는 분이 이미 Premium을 사용 중이라 선물을 거절했어요. 전액 환불해 드렸어요.",
    refundTime: "결제한 카드에 환불 내역이 표시되기까지 보통 영업일 기준 5~10일이 걸려요.",
    give: "Tigertest Premium을 선물하세요", who: "주변에 시험을 준비하는 분이 있나요?", pitch: "더 많이 연습할 수 있게 도와주세요. 원하는 날짜를 선택하고 메시지를 남길 수 있어요.", send: "선물 보내기", resume: "Tigertest와 함께 공부해 주셔서 감사합니다. 지난번에 멈춘 곳부터 계속 연습할 수 있어요.",
  },
  zh: {
    alt: "捧着礼物的 Tigertest 小老虎", gift: "送给你的礼物", from: n => `${n} 送给你一份 Tigertest Premium`,
    greeting: { christmas: "节日快乐！", reyes: "三王节快乐！", "lunar-new-year": "新春快乐！", eid: "开斋节快乐！", "hari-raya": "开斋节快乐！", diwali: "排灯节快乐！", birthday: "生日快乐！", graduation: "恭喜毕业！", "good-luck": "祝你考试顺利！" },
    benefits: "Premium 权益",
    unlocks: ["更多练习题组和模拟试卷", "部分考试提供计时模拟考", "每道题的正确率和常错题等完整统计", "完整使用 600 多项考试的全部内容", "一次付费，永久使用，无需订阅。"],
    claim: "领取礼物", redeem: "点击按钮，登录或免费注册账号。使用该账号登录的所有设备都能使用 Premium。礼物永不过期。也可以在以下网址输入礼品码。", code: "礼品码", thanks: "谢谢！",
    checkout: e => `我们会将 Tigertest Premium 礼物的领取链接发送至 ${e}。`,
    receipt: "Tigertest Premium 礼物购买确认", paid: "感谢购买，礼物已付款。",
    now: "我们正在发送包含你的留言和领取链接的邮件。", later: "我们会在你选定的日期，按你所在时区的上午 8 点左右，发送包含你的留言和领取链接的邮件。",
    keep: "你也可以把礼品码写在贺卡上。任何拿到礼品码的人都能领取礼物，且只能领取一次。请只把礼品码交给收礼人。",
    decline: "如果收礼人已有 Premium，可以拒收，我们会为你退款。如有疑问，请回复此邮件。",
    refund: "礼物款项已退还", why: "收礼人已有 Premium，选择了拒收。我们已为你全额退款。",
    refundTime: "款项通常会在 5 至 10 个工作日内退回原支付卡。",
    give: "赠送 Tigertest Premium", who: "你身边有人正在备考吗？", pitch: "送一份礼物，帮对方多加练习。你可以选择送达日期并附上留言。", send: "发送礼物", resume: "感谢你使用 Tigertest 学习。你随时可以从上次停下的地方继续练习。",
  },
  de: {
    alt: "Tigertest-Tiger mit Geschenk", gift: "Ein Geschenk für dich", from: n => `${n} schenkt dir Tigertest Premium`,
    greeting: { christmas: "Frohe Festtage!", reyes: "Schönen Dreikönigstag!", "lunar-new-year": "Alles Gute zum Mondneujahr!", eid: "Frohes Zuckerfest!", "hari-raya": "Frohes Hari Raya!", diwali: "Frohes Diwali!", birthday: "Alles Gute zum Geburtstag!", graduation: "Glückwunsch zum Abschluss!", "good-luck": "Viel Glück bei der Prüfung!" },
    benefits: "Das bietet Premium",
    unlocks: ["Weitere Übungsblöcke und Probetests", "Prüfungssimulationen mit Zeitlimit, sofern verfügbar", "Vollständige Statistik mit Trefferquote pro Frage und häufigen Fehlern", "Voller Zugriff auf über 600 Prüfungen", "Einmal zahlen, dauerhaft nutzen. Kein Abo."],
    claim: "Geschenk einlösen", redeem: "Klicke auf die Schaltfläche und melde dich an oder erstelle ein kostenloses Konto. Premium gilt auf allen Geräten mit diesem Konto. Das Geschenk verfällt nicht. Du kannst den Code auch hier eingeben:", code: "Geschenkcode", thanks: "Vielen Dank,",
    checkout: e => `Wir schicken den Link zum Einlösen von Tigertest Premium an ${e}.`,
    receipt: "Geschenkbestätigung für Tigertest Premium", paid: "Danke! Dein Geschenk ist bezahlt.",
    now: "Wir schicken gerade die E-Mail mit deiner Nachricht und dem Link zum Einlösen.", later: "Wir schicken die E-Mail mit deiner Nachricht und dem Link zum Einlösen am gewählten Tag gegen 8 Uhr morgens deiner Ortszeit.",
    keep: "Du kannst den Code auch in eine Karte schreiben. Wer ihn hat, kann das Geschenk einmal einlösen. Gib ihn nur an die beschenkte Person weiter.",
    decline: "Wer schon Premium hat, kann das Geschenk ablehnen. Dann bekommst du dein Geld zurück. Bei Fragen antworte auf diese E-Mail.",
    refund: "Dein Geschenk wurde erstattet", why: "Die beschenkte Person hat schon Premium und hat das Geschenk abgelehnt. Wir haben dir den vollen Betrag erstattet.",
    refundTime: "Die Gutschrift erscheint in der Regel innerhalb von 5 bis 10 Werktagen auf deiner Kartenabrechnung.",
    give: "Verschenke Tigertest Premium", who: "Kennst du jemanden, der für eine Prüfung lernt?", pitch: "Unterstütze die Person beim Üben. Wähle einen Tag und schreibe eine persönliche Nachricht.", send: "Geschenk senden", resume: "Danke, dass du mit Tigertest lernst. Du kannst jederzeit dort weitermachen, wo du aufgehört hast.",
  },
  fr: {
    alt: "Le tigre de Tigertest avec un cadeau", gift: "Un cadeau pour toi", from: n => `${n} t’offre Tigertest Premium`,
    greeting: { christmas: "Joyeuses fêtes !", reyes: "Bonne fête des Rois !", "lunar-new-year": "Bonne année lunaire !", eid: "Bonne fête de l’Aïd !", "hari-raya": "Joyeux Hari Raya !", diwali: "Joyeux Diwali !", birthday: "Joyeux anniversaire !", graduation: "Bravo pour ton diplôme !", "good-luck": "Bonne chance pour ton examen !" },
    benefits: "Les avantages de Premium",
    unlocks: ["Des séries d’exercices et des tests supplémentaires", "Des examens blancs chronométrés quand ils sont proposés", "Des statistiques complètes sur les réussites par question et les erreurs fréquentes", "L’accès complet à plus de 600 examens", "Un paiement unique pour un accès permanent, sans abonnement."],
    claim: "Activer mon cadeau", redeem: "Clique sur le bouton, puis connecte-toi ou crée un compte gratuit. Premium sera disponible sur tous tes appareils avec ce compte. Le cadeau n’expire pas. Tu peux aussi saisir le code sur", code: "Code cadeau", thanks: "Merci,",
    checkout: e => `Nous enverrons le lien pour activer Tigertest Premium à ${e}.`,
    receipt: "Confirmation de ton cadeau Tigertest Premium", paid: "Merci ! Le paiement de ton cadeau est confirmé.",
    now: "Nous envoyons le courriel avec ton message et le lien d’activation.", later: "Nous enverrons le courriel avec ton message et le lien d’activation le jour choisi vers 8 h du matin, heure locale chez toi.",
    keep: "Tu peux aussi écrire le code sur une carte. Toute personne qui le possède peut l’utiliser une seule fois. Partage-le uniquement avec le destinataire.",
    decline: "Si le destinataire a déjà Premium, il peut refuser le cadeau et nous te rembourserons. Pour toute question, réponds à ce courriel.",
    refund: "Ton cadeau a été remboursé", why: "Le destinataire avait déjà Premium et a refusé ton cadeau. Nous avons remboursé la totalité du montant.",
    refundTime: "Le remboursement apparaît en général sur le relevé de ta carte sous 5 à 10 jours ouvrés.",
    give: "Offre Tigertest Premium", who: "Tu connais quelqu’un qui prépare un examen ?", pitch: "Aide cette personne à s’entraîner. Choisis le jour de l’envoi et ajoute un mot personnel.", send: "Envoyer un cadeau", resume: "Merci d’étudier avec Tigertest. Tu peux reprendre tes exercices là où tu en étais.",
  },
  it: {
    alt: "La tigre di Tigertest con un regalo", gift: "Un regalo per te", from: n => `${n} ti ha regalato Tigertest Premium`,
    greeting: { christmas: "Buone feste!", reyes: "Buona Epifania!", "lunar-new-year": "Buon anno lunare!", eid: "Buon Eid!", "hari-raya": "Buon Hari Raya!", diwali: "Buon Diwali!", birthday: "Buon compleanno!", graduation: "Congratulazioni per il tuo traguardo!", "good-luck": "In bocca al lupo per l’esame!" },
    benefits: "Cosa include Premium",
    unlocks: ["Altre serie di esercizi e prove pratiche", "Simulazioni a tempo, dove disponibili", "Statistiche complete su risposte corrette per domanda ed errori ricorrenti", "Accesso completo a oltre 600 esami", "Un solo pagamento, accesso permanente e nessun abbonamento."],
    claim: "Riscatta il regalo", redeem: "Premi il pulsante e accedi o crea un account gratuito. Premium sarà disponibile su tutti i dispositivi con questo account. Il regalo non scade. Puoi anche inserire il codice su", code: "Codice regalo", thanks: "Grazie,",
    checkout: e => `Invieremo il link per riscattare Tigertest Premium a ${e}.`,
    receipt: "Conferma del regalo Tigertest Premium", paid: "Grazie! Il pagamento del regalo è confermato.",
    now: "Stiamo inviando l’email con il tuo messaggio e il link per riscattare il regalo.", later: "Invieremo l’email con il tuo messaggio e il link per riscattare il regalo il giorno scelto verso le 8 del mattino nel tuo fuso orario.",
    keep: "Puoi anche scrivere il codice su un biglietto. Chiunque abbia il codice può usarlo una sola volta. Condividilo solo con la persona a cui fai il regalo.",
    decline: "Se ha già Premium, può rifiutare il regalo e ti rimborseremo. Se hai domande, rispondi a questa email.",
    refund: "Abbiamo rimborsato il tuo regalo", why: "La persona aveva già Premium e ha rifiutato il regalo. Ti abbiamo rimborsato l’intero importo.",
    refundTime: "Di solito il rimborso compare sull’estratto conto della carta usata per il pagamento entro 5-10 giorni lavorativi.",
    give: "Regala Tigertest Premium", who: "Conosci qualcuno che sta preparando un esame?", pitch: "Aiutalo a esercitarsi. Scegli la data di consegna e aggiungi un messaggio personale.", send: "Invia un regalo", resume: "Grazie per aver scelto Tigertest. Puoi riprendere gli esercizi da dove li hai lasciati.",
  },
  pl: {
    alt: "Tygrys Tigertest z prezentem", gift: "Prezent dla Ciebie", from: n => `Tigertest Premium w prezencie od ${n}`,
    greeting: { christmas: "Wesołych świąt!", reyes: "Wesołego święta Trzech Króli!", "lunar-new-year": "Szczęśliwego Nowego Roku Księżycowego!", eid: "Radosnego święta Eid!", "hari-raya": "Radosnego Hari Raya!", diwali: "Radosnego Diwali!", birthday: "Wszystkiego najlepszego z okazji urodzin!", graduation: "Gratulacje z okazji ukończenia nauki!", "good-luck": "Powodzenia na egzaminie!" },
    benefits: "Co daje Premium",
    unlocks: ["Dodatkowe zestawy ćwiczeń i testy próbne", "Egzaminy próbne na czas, jeśli są dostępne", "Pełne statystyki poprawności odpowiedzi na każde pytanie i częstych błędów", "Pełny dostęp do ponad 600 egzaminów", "Jedna opłata, dostęp na stałe. Bez abonamentu."],
    claim: "Odbierz prezent", redeem: "Kliknij przycisk i zaloguj się lub utwórz bezpłatne konto. Premium działa na każdym urządzeniu po zalogowaniu na to konto. Prezent nie traci ważności. Kod możesz też wpisać na stronie", code: "Kod prezentu", thanks: "Dziękuję,",
    checkout: e => `Link do odbioru Tigertest Premium wyślemy na adres ${e}.`,
    receipt: "Potwierdzenie zakupu prezentu Tigertest Premium", paid: "Dziękujemy za opłacenie prezentu!",
    now: "Wysyłamy e-mail z Twoją wiadomością i linkiem do odbioru prezentu.", later: "E-mail z Twoją wiadomością i linkiem do odbioru prezentu wyślemy w wybranym dniu około godziny 8 rano w Twojej strefie czasowej.",
    keep: "Kod możesz też wpisać na kartce. Każdy, kto go zna, może odebrać prezent tylko raz. Podaj go wyłącznie obdarowanej osobie.",
    decline: "Jeśli ta osoba ma już Premium, może odrzucić prezent, a my zwrócimy Ci pieniądze. W razie pytań odpowiedz na ten e-mail.",
    refund: "Zwrot pieniędzy za prezent", why: "Obdarowana osoba ma już Premium i odrzuciła prezent. Zwróciliśmy Ci całą kwotę.",
    refundTime: "Zwrot zwykle pojawia się na wyciągu z karty użytej do zapłaty w ciągu 5 do 10 dni roboczych.",
    give: "Podaruj Tigertest Premium", who: "Znasz kogoś, kto uczy się do egzaminu?", pitch: "Pomóż tej osobie w nauce. Wybierz datę wysyłki i dodaj kilka słów od siebie.", send: "Wyślij prezent", resume: "Dziękujemy za naukę z Tigertest. Możesz wrócić do ćwiczeń od miejsca przerwania.",
  },
  nl: {
    alt: "De tijger van Tigertest met een cadeau", gift: "Een cadeau voor jou", from: n => `${n} geeft je Tigertest Premium cadeau`,
    greeting: { christmas: "Fijne feestdagen!", reyes: "Fijne Driekoningen!", "lunar-new-year": "Gelukkig maannieuwjaar!", eid: "Fijn Suikerfeest!", "hari-raya": "Fijne Hari Raya!", diwali: "Fijne Diwali!", birthday: "Gefeliciteerd met je verjaardag!", graduation: "Gefeliciteerd met je diploma!", "good-luck": "Succes met je examen!" },
    benefits: "Dit krijg je met Premium",
    unlocks: ["Extra oefenreeksen en oefentoetsen", "Proefexamens met tijdslimiet waar beschikbaar", "Volledige statistieken met de score per vraag en veelgemaakte fouten", "Volledige toegang tot ruim 600 examens", "Eén keer betalen, altijd toegang. Geen abonnement."],
    claim: "Cadeau inwisselen", redeem: "Klik op de knop en log in of maak gratis een account aan. Premium werkt op alle apparaten waarop je met dit account inlogt. Het cadeau verloopt nooit. Je kunt de code ook invoeren op", code: "Cadeaucode", thanks: "Bedankt,",
    checkout: e => `We sturen de link om Tigertest Premium te activeren naar ${e}.`,
    receipt: "Bevestiging van je Tigertest Premium-cadeau", paid: "Bedankt! Je cadeau is betaald.",
    now: "We sturen nu de e-mail met je bericht en de link om het cadeau in te wisselen.", later: "We sturen de e-mail met je bericht en de link om het cadeau in te wisselen op de gekozen dag rond 8 uur ’s ochtends in jouw tijdzone.",
    keep: "Je kunt de code ook op een kaartje schrijven. Iedereen met de code kan het cadeau eenmalig inwisselen. Deel de code alleen met de ontvanger.",
    decline: "Heeft de ontvanger al Premium? Dan kan die het cadeau weigeren en krijg jij je geld terug. Beantwoord deze e-mail als je vragen hebt.",
    refund: "Je cadeau is terugbetaald", why: "De ontvanger had al Premium en heeft het cadeau geweigerd. We hebben het hele bedrag terugbetaald.",
    refundTime: "Je ziet de terugbetaling meestal binnen 5 tot 10 werkdagen op het afschrift van de kaart waarmee je hebt betaald.",
    give: "Geef Tigertest Premium cadeau", who: "Ken je iemand die voor een examen leert?", pitch: "Help die persoon met oefenen. Kies de bezorgdatum en voeg een persoonlijk bericht toe.", send: "Cadeau sturen", resume: "Bedankt dat je met Tigertest leert. Je kunt verder oefenen waar je gebleven was.",
  },
  pt: {
    alt: "Tigre do Tigertest com um presente", gift: "Um presente para ti", from: n => `${n} ofereceu-te o Tigertest Premium`,
    greeting: { christmas: "Boas festas!", reyes: "Feliz Dia de Reis!", "lunar-new-year": "Feliz Ano Novo Lunar!", eid: "Feliz Eid!", "hari-raya": "Feliz Hari Raya!", diwali: "Feliz Diwali!", birthday: "Feliz aniversário!", graduation: "Parabéns pela conclusão do curso!", "good-luck": "Boa sorte no exame!" },
    benefits: "Vantagens do Premium",
    unlocks: ["Mais séries de exercícios e testes de preparação", "Simulações de exame com tempo limitado, quando disponíveis", "Estatísticas completas de acertos por pergunta e erros frequentes", "Acesso completo a mais de 600 exames", "Um só pagamento, acesso permanente. Sem subscrição."],
    claim: "Receber o presente", redeem: "Carrega no botão e inicia sessão ou cria uma conta gratuita. Podes usar o Premium em todos os dispositivos com essa conta. O presente não expira. Também podes introduzir o código em", code: "Código do presente", thanks: "Obrigado,",
    checkout: e => `Vamos enviar a ligação para ativar o Tigertest Premium para ${e}.`,
    receipt: "Confirmação do presente Tigertest Premium", paid: "Obrigado! O teu presente está pago.",
    now: "Estamos a enviar um email com a tua mensagem e a ligação para receber o presente.", later: "Enviaremos um email com a tua mensagem e a ligação para receber o presente no dia escolhido, por volta das 8 da manhã no teu fuso horário.",
    keep: "Também podes escrever o código num cartão. Qualquer pessoa com o código pode usá-lo uma única vez. Partilha-o apenas com o destinatário.",
    decline: "Se já tiver Premium, o destinatário pode recusar o presente e devolvemos-te o dinheiro. Em caso de dúvida, responde a este email.",
    refund: "Reembolsámos o teu presente", why: "O destinatário já tinha Premium e recusou o presente. Devolvemos-te o valor total.",
    refundTime: "O reembolso costuma aparecer no extrato do cartão usado no pagamento num prazo de 5 a 10 dias úteis.",
    give: "Oferece o Tigertest Premium", who: "Conheces alguém que esteja a preparar-se para um exame?", pitch: "Ajuda essa pessoa a praticar. Escolhe o dia da entrega e acrescenta uma mensagem pessoal.", send: "Enviar um presente", resume: "Obrigado por estudares com o Tigertest. Podes retomar os exercícios onde ficaste.",
  },
  sv: {
    alt: "Tigertests tiger med en present", gift: "En present till dig", from: n => `${n} har gett dig Tigertest Premium`,
    greeting: { christmas: "God helg!", reyes: "Glad trettondag!", "lunar-new-year": "Gott nytt månår!", eid: "Glad eid!", "hari-raya": "Glad Hari Raya!", diwali: "Glad diwali!", birthday: "Grattis på födelsedagen!", graduation: "Grattis till examen!", "good-luck": "Lycka till på provet!" },
    benefits: "Det här ingår i Premium",
    unlocks: ["Fler övningsserier och övningsprov", "Prov på tid där det finns", "Fullständig statistik över rätta svar per fråga och återkommande fel", "Full tillgång till över 600 prov", "Betala en gång och behåll tillgången. Ingen prenumeration."],
    claim: "Lös in presenten", redeem: "Tryck på knappen och logga in eller skapa ett gratis konto. Premium fungerar på alla enheter där du loggar in med det kontot. Presenten har inget slutdatum. Du kan också ange koden på", code: "Presentkod", thanks: "Tack,",
    checkout: e => `Vi skickar länken för att lösa in Tigertest Premium till ${e}.`,
    receipt: "Bekräftelse på din gåva med Tigertest Premium", paid: "Tack! Din present är betald.",
    now: "Vi skickar nu ett mejl med ditt meddelande och länken för att lösa in presenten.", later: "Vi skickar ett mejl med ditt meddelande och länken för att lösa in presenten omkring klockan 8 på morgonen i din tidszon den dag du valt.",
    keep: "Du kan också skriva koden på ett kort. Vem som helst med koden kan lösa in presenten en gång. Dela den bara med mottagaren.",
    decline: "Om mottagaren redan har Premium går det att tacka nej. Då får du pengarna tillbaka. Svara på det här mejlet om du har frågor.",
    refund: "Du har fått pengarna tillbaka för presenten", why: "Mottagaren hade redan Premium och tackade nej. Vi har betalat tillbaka hela beloppet.",
    refundTime: "Återbetalningen syns normalt inom 5 till 10 arbetsdagar på kortet du betalade med.",
    give: "Ge bort Tigertest Premium", who: "Känner du någon som pluggar inför ett prov?", pitch: "Hjälp till med extra övning. Välj leveransdag och skriv ett personligt meddelande.", send: "Skicka en present", resume: "Tack för att du pluggar med Tigertest. Du kan fortsätta där du slutade.",
  },
  da: {
    alt: "Tigertests tiger med en gave", gift: "En gave til dig", from: n => `${n} har givet dig Tigertest Premium`,
    greeting: { christmas: "Glædelig højtid!", reyes: "Glædelig helligtrekongersdag!", "lunar-new-year": "Godt månenytår!", eid: "Glædelig eid!", "hari-raya": "Glædelig Hari Raya!", diwali: "Glædelig diwali!", birthday: "Tillykke med fødselsdagen!", graduation: "Tillykke med eksamen!", "good-luck": "Held og lykke med prøven!" },
    benefits: "Det får du med Premium",
    unlocks: ["Flere opgavesæt og øvelsesprøver", "Prøveeksamener på tid, hvor de findes", "Fuld statistik over rigtige svar pr. spørgsmål og gentagne fejl", "Fuld adgang til over 600 prøver", "Betal én gang, og behold adgangen. Intet abonnement."],
    claim: "Indløs gaven", redeem: "Tryk på knappen, og log ind eller opret en gratis konto. Premium virker på alle enheder, hvor du logger ind med den konto. Gaven udløber ikke. Du kan også indtaste koden på", code: "Gavekode", thanks: "Tak,",
    checkout: e => `Vi sender linket til at indløse Tigertest Premium til ${e}.`,
    receipt: "Bekræftelse på din gave med Tigertest Premium", paid: "Tak! Din gave er betalt.",
    now: "Vi sender nu en mail med din besked og linket til at indløse gaven.", later: "Vi sender en mail med din besked og linket til at indløse gaven omkring kl. 8 om morgenen i din tidszone på den valgte dag.",
    keep: "Du kan også skrive koden på et kort. Alle med koden kan indløse gaven én gang. Del den kun med modtageren.",
    decline: "Hvis modtageren allerede har Premium, kan vedkommende takke nej. Så får du pengene tilbage. Svar på denne mail, hvis du har spørgsmål.",
    refund: "Vi har refunderet din gave", why: "Modtageren havde allerede Premium og takkede nej. Vi har tilbagebetalt hele beløbet.",
    refundTime: "Du kan normalt se tilbagebetalingen på det kort, du betalte med, inden for 5 til 10 hverdage.",
    give: "Giv Tigertest Premium i gave", who: "Kender du en, der læser til eksamen?", pitch: "Hjælp med lidt ekstra træning. Vælg en leveringsdag, og skriv en personlig besked.", send: "Send en gave", resume: "Tak, fordi du øver dig med Tigertest. Du kan fortsætte, hvor du slap.",
  },
  ja: {
    alt: "プレゼントを持った Tigertest のトラ", gift: "プレゼントが届きました", from: n => `${n}さんから Tigertest Premium のプレゼントが届きました`,
    greeting: { christmas: "素敵な年末年始をお過ごしください！", reyes: "三王の日おめでとうございます！", "lunar-new-year": "旧正月おめでとうございます！", eid: "イードおめでとうございます！", "hari-raya": "ハリラヤおめでとうございます！", diwali: "ディワリおめでとうございます！", birthday: "お誕生日おめでとうございます！", graduation: "ご卒業おめでとうございます！", "good-luck": "試験、応援しています！" },
    benefits: "Premium の特典",
    unlocks: ["追加の練習問題セットと練習テスト", "対応する試験では時間制限付きの模擬試験", "問題ごとの正答率や繰り返す間違いなどの詳しい統計", "600 種類を超える試験の全コンテンツ", "一度の支払いでずっと使えます。定期購入は不要です。"],
    claim: "プレゼントを受け取る", redeem: "ボタンを押してログインするか、無料アカウントを作成してください。同じアカウントでログインすれば、どの端末でも Premium を使えます。有効期限はありません。次のページでコードを入力することもできます。", code: "ギフトコード", thanks: "ありがとうございます。",
    checkout: e => `Tigertest Premium の受け取り用リンクを ${e} にお送りします。`,
    receipt: "Tigertest Premium ギフトのご購入確認", paid: "ご購入ありがとうございます。お支払いが完了しました。",
    now: "メッセージと受け取り用リンクをメールでお送りしています。", later: "ご指定の日の午前 8 時ごろ（購入者の現地時間）にメッセージと受け取り用リンクをメールでお送りします。",
    keep: "コードをカードに書いて渡すこともできます。コードを知っている人なら誰でも一度だけ引き換えられるため、贈る相手にだけお伝えください。",
    decline: "お相手がすでに Premium を利用していて受け取りを辞退した場合は、返金いたします。ご不明な点はこのメールにご返信ください。",
    refund: "ギフト代金を返金しました", why: "お相手がすでに Premium を利用中で受け取りを辞退したため、全額を返金しました。",
    refundTime: "お支払いに使用したカードの明細には通常 5～10 営業日で反映されます。",
    give: "Tigertest Premium を贈ろう", who: "身近に試験の準備をしている方はいませんか？", pitch: "練習の機会を贈って応援しましょう。お届け日を選んで、メッセージも添えられます。", send: "ギフトを贈る", resume: "Tigertest をご利用いただきありがとうございます。前回の続きからいつでも練習できます。",
  },
  nb: {
    alt: "Tigertest-tigeren med en gave", gift: "En gave til deg", from: n => `${n} har gitt deg Tigertest Premium`,
    greeting: { christmas: "God høytid!", reyes: "God helligtrekongersdag!", "lunar-new-year": "Godt månenyttår!", eid: "God id!", "hari-raya": "God Hari Raya!", diwali: "God diwali!", birthday: "Gratulerer med dagen!", graduation: "Gratulerer med fullført utdanning!", "good-luck": "Lykke til på prøven!" },
    benefits: "Dette får du med Premium",
    unlocks: ["Flere oppgavesett og øvingsprøver", "Prøveeksamener på tid der det er tilgjengelig", "Full statistikk over riktige svar per spørsmål og feil som går igjen", "Full tilgang til over 600 prøver", "Betal én gang og behold tilgangen. Ingen abonnementskostnader."],
    claim: "Løs inn gaven", redeem: "Trykk på knappen og logg inn eller opprett en gratis konto. Premium fungerer på alle enheter der du logger inn på denne kontoen. Gaven utløper aldri. Du kan også skrive inn koden på", code: "Gavekode", thanks: "Takk,",
    checkout: e => `Vi sender lenken for å løse inn Tigertest Premium til ${e}.`,
    receipt: "Bekreftelse på gaven med Tigertest Premium", paid: "Takk! Gaven din er betalt.",
    now: "Vi sender nå en e-post med meldingen din og en lenke for å løse inn gaven.", later: "Vi sender e-posten med meldingen din og en lenke for å løse inn gaven rundt klokken 8 om morgenen i din tidssone på valgt dag.",
    keep: "Du kan også skrive koden på et kort. Alle med koden kan løse inn gaven én gang. Del den bare med mottakeren.",
    decline: "Hvis mottakeren allerede har Premium, kan vedkommende takke nei til gaven. Da får du pengene tilbake. Svar på denne e-posten hvis du lurer på noe.",
    refund: "Vi har refundert gaven din", why: "Mottakeren hadde allerede Premium og takket nei til gaven. Vi har betalt tilbake hele beløpet.",
    refundTime: "Du ser vanligvis tilbakebetalingen på kortet du betalte med, innen 5 til 10 virkedager.",
    give: "Gi bort Tigertest Premium", who: "Kjenner du noen som øver til en prøve?", pitch: "Gjør det lettere å øve mer. Velg leveringsdag og legg til en personlig melding.", send: "Send en gave", resume: "Takk for at du øver med Tigertest. Du kan fortsette der du slapp.",
  },
  fi: {
    alt: "Tigertest-tiikeri lahja kädessään", gift: "Lahja sinulle", from: n => `${n} antoi sinulle lahjaksi Tigertest Premiumin`,
    greeting: { christmas: "Hyvää juhlakautta!", reyes: "Hyvää loppiaista!", "lunar-new-year": "Hyvää kuun uuttavuotta!", eid: "Hyvää eid-juhlaa!", "hari-raya": "Hyvää Hari Rayaa!", diwali: "Hyvää diwalia!", birthday: "Hyvää syntymäpäivää!", graduation: "Onnea valmistumisen johdosta!", "good-luck": "Onnea kokeeseen!" },
    benefits: "Premiumin edut",
    unlocks: ["Lisää tehtäväsarjoja ja harjoituskokeita", "Aikarajallisia harjoituskokeita, jos niitä on tarjolla", "Täydet tilastot kysymyskohtaisesta osumatarkkuudesta ja toistuvista virheistä", "Kaikki sisältö yli 600 kokeeseen", "Yksi maksu ja pysyvä käyttöoikeus ilman tilausta."],
    claim: "Lunasta lahja", redeem: "Paina painiketta ja kirjaudu sisään tai luo ilmainen tili. Premium toimii kaikilla laitteilla, joilla kirjaudut tälle tilille. Lahja ei vanhene. Voit syöttää koodin myös osoitteessa", code: "Lahjakoodi", thanks: "Kiitos,",
    checkout: e => `Lähetämme Tigertest Premiumin lunastuslinkin osoitteeseen ${e}.`,
    receipt: "Vahvistus Tigertest Premium -lahjasta", paid: "Kiitos! Lahjasi on maksettu.",
    now: "Lähetämme parhaillaan sähköpostia, jossa on viestisi ja lahjan lunastuslinkki.", later: "Lähetämme viestisi ja lahjan lunastuslinkin sähköpostitse valitsemanasi päivänä noin kello 8 aamulla paikallista aikaasi.",
    keep: "Voit myös kirjoittaa koodin korttiin. Kuka tahansa koodin tietävä voi lunastaa lahjan kerran. Jaa koodi vain lahjan saajalle.",
    decline: "Jos saajalla on jo Premium, hän voi kieltäytyä lahjasta, jolloin palautamme rahasi. Jos sinulla on kysyttävää, vastaa tähän viestiin.",
    refund: "Lahjan hinta on palautettu", why: "Saajalla oli jo Premium ja hän kieltäytyi lahjasta. Palautimme koko summan.",
    refundTime: "Palautus näkyy yleensä maksukorttisi tapahtumissa 5-10 arkipäivän kuluessa.",
    give: "Anna lahjaksi Tigertest Premium", who: "Tunnetko jonkun, joka valmistautuu kokeeseen?", pitch: "Auta häntä harjoittelemaan. Valitse toimituspäivä ja kirjoita oma viestisi.", send: "Lähetä lahja", resume: "Kiitos, että opiskelet Tigertestissä. Voit jatkaa siitä, mihin jäit.",
  },
  hu: {
    alt: "A Tigertest tigrise ajándékkal", gift: "Ajándékot kaptál", from: n => `${n} Tigertest Premium hozzáférést ajándékozott neked`,
    greeting: { christmas: "Kellemes ünnepeket!", reyes: "Boldog háromkirályok napját!", "lunar-new-year": "Boldog holdújévet!", eid: "Boldog böjttörő ünnepet!", "hari-raya": "Boldog Hari Rayát!", diwali: "Boldog diválit!", birthday: "Boldog születésnapot!", graduation: "Gratulálunk a végzéshez!", "good-luck": "Sok sikert a vizsgához!" },
    benefits: "A Premium előnyei",
    unlocks: ["További feladatsorok és gyakorlótesztek", "Időre kitölthető próbavizsgák, ahol elérhetők", "Részletes statisztikák a helyes válaszok arányáról kérdésenként és a visszatérő hibákról", "Teljes hozzáférés több mint 600 vizsga anyagához", "Egyszeri fizetés, korlátlan idejű hozzáférés, előfizetés nélkül."],
    claim: "Átveszem az ajándékot", redeem: "Kattints a gombra, majd jelentkezz be, vagy hozz létre egy ingyenes fiókot. A Premium minden eszközön elérhető, ahol ezzel a fiókkal jelentkezel be. Az ajándék nem jár le. A kódot itt is megadhatod:", code: "Ajándékkód", thanks: "Köszönöm,",
    checkout: e => `A Tigertest Premium ajándék átvételéhez szükséges linket erre a címre küldjük: ${e}.`,
    receipt: "Tigertest Premium ajándék visszaigazolása", paid: "Köszönjük! Sikeresen kifizetted az ajándékot.",
    now: "Már küldjük is az e-mailt az üzeneteddel és az átvételhez szükséges linkkel.", later: "A kiválasztott napon a te időzónád szerint reggel 8 óra körül küldjük el az e-mailt az üzeneteddel és az átvételhez szükséges linkkel.",
    keep: "A kódot üdvözlőlapra is ráírhatod. A kóddal bárki átveheti az ajándékot, de csak egyszer. Csak a megajándékozottal oszd meg.",
    decline: "Ha a címzettnek már van Premium hozzáférése, visszautasíthatja az ajándékot, és visszatérítjük az árát. Ha kérdésed van, válaszolj erre az e-mailre.",
    refund: "Visszatérítettük az ajándék árát", why: "A címzettnek már volt Premium hozzáférése, ezért visszautasította az ajándékot. A teljes összeget visszatérítettük.",
    refundTime: "Az összeg általában 5-10 munkanapon belül megjelenik a fizetéshez használt kártyád számlakivonatán.",
    give: "Ajándékozz Tigertest Premium hozzáférést", who: "Van olyan ismerősöd, aki vizsgára készül?", pitch: "Segíts neki a gyakorlásban. Válaszd ki a kézbesítés napját, és írj személyes üzenetet.", send: "Ajándék küldése", resume: "Köszönjük, hogy a Tigertesttel tanulsz. Ott folytathatod a gyakorlást, ahol abbahagytad.",
  },
  ro: {
    alt: "Tigrul Tigertest cu un cadou", gift: "Un cadou pentru tine", from: n => `${n} ți-a oferit cadou Tigertest Premium`,
    greeting: { christmas: "Sărbători fericite!", reyes: "La mulți ani de Ziua Regilor!", "lunar-new-year": "Un an nou lunar fericit!", eid: "Eid fericit!", "hari-raya": "Hari Raya fericit!", diwali: "Diwali fericit!", birthday: "La mulți ani!", graduation: "Felicitări pentru absolvire!", "good-luck": "Mult succes la examen!" },
    benefits: "Ce include Premium",
    unlocks: ["Mai multe seturi de exerciții și teste de pregătire", "Simulări de examen cronometrate, acolo unde sunt disponibile", "Statistici complete despre răspunsurile corecte la fiecare întrebare și greșelile frecvente", "Acces complet la peste 600 de examene", "O singură plată, acces permanent. Fără abonament."],
    claim: "Primește cadoul", redeem: "Apasă pe buton și autentifică-te sau creează un cont gratuit. Premium funcționează pe toate dispozitivele pe care folosești acest cont. Cadoul nu expiră. Poți introduce codul și la", code: "Codul cadoului", thanks: "Mulțumesc,",
    checkout: e => `Vom trimite linkul pentru activarea cadoului Tigertest Premium la ${e}.`,
    receipt: "Confirmarea cadoului Tigertest Premium", paid: "Mulțumim! Plata cadoului a fost confirmată.",
    now: "Trimitem acum un e-mail cu mesajul tău și linkul pentru primirea cadoului.", later: "Vom trimite e-mailul cu mesajul tău și linkul pentru primirea cadoului în ziua aleasă, în jurul orei 8 dimineața, în fusul tău orar.",
    keep: "Poți scrie codul și pe o felicitare. Oricine are codul poate primi cadoul o singură dată. Trimite-l doar persoanei căreia îi faci cadoul.",
    decline: "Dacă are deja Premium, poate refuza cadoul și îți vom restitui banii. Dacă ai întrebări, răspunde la acest e-mail.",
    refund: "Ți-am restituit banii pentru cadou", why: "Destinatarul avea deja Premium și a refuzat cadoul. Ți-am restituit întreaga sumă.",
    refundTime: "Banii apar, de obicei, pe extrasul cardului folosit la plată în 5 până la 10 zile lucrătoare.",
    give: "Oferă cadou Tigertest Premium", who: "Cunoști pe cineva care se pregătește pentru un examen?", pitch: "Ajută acea persoană să exerseze mai mult. Alege ziua livrării și adaugă un mesaj personal.", send: "Trimite un cadou", resume: "Îți mulțumim că înveți cu Tigertest. Poți relua exercițiile de unde ai rămas.",
  },
  el: {
    alt: "Η τίγρη του Tigertest με ένα δώρο", gift: "Ένα δώρο για σένα", from: n => `Tigertest Premium, ένα δώρο από ${n}`,
    greeting: { christmas: "Καλές γιορτές!", reyes: "Χρόνια πολλά για τη γιορτή των Τριών Μάγων!", "lunar-new-year": "Καλή σεληνιακή χρονιά!", eid: "Καλό Μπαϊράμι!", "hari-raya": "Χαρούμενο Χάρι Ράγια!", diwali: "Χαρούμενο Ντιβάλι!", birthday: "Χρόνια πολλά για τα γενέθλιά σου!", graduation: "Συγχαρητήρια για την αποφοίτησή σου!", "good-luck": "Καλή επιτυχία στις εξετάσεις!" },
    benefits: "Τι περιλαμβάνει το Premium",
    unlocks: ["Επιπλέον σειρές ασκήσεων και τεστ εξάσκησης", "Προσομοιώσεις με χρονικό όριο, όπου διατίθενται", "Πλήρη στατιστικά με ποσοστά επιτυχίας ανά ερώτηση και συχνά λάθη", "Πλήρη πρόσβαση σε περισσότερες από 600 εξετάσεις", "Μία πληρωμή και μόνιμη πρόσβαση, χωρίς συνδρομή."],
    claim: "Παραλαβή δώρου", redeem: "Πάτησε το κουμπί και συνδέσου ή δημιούργησε δωρεάν λογαριασμό. Το Premium ισχύει σε κάθε συσκευή όπου συνδέεσαι με αυτόν τον λογαριασμό. Το δώρο δεν λήγει. Μπορείς επίσης να βάλεις τον κωδικό στο", code: "Κωδικός δώρου", thanks: "Ευχαριστώ,",
    checkout: e => `Θα στείλουμε τον σύνδεσμο ενεργοποίησης του Tigertest Premium στη διεύθυνση ${e}.`,
    receipt: "Επιβεβαίωση δώρου Tigertest Premium", paid: "Ευχαριστούμε! Η πληρωμή του δώρου ολοκληρώθηκε.",
    now: "Στέλνουμε τώρα το email με το μήνυμά σου και τον σύνδεσμο παραλαβής.", later: "Θα στείλουμε το email με το μήνυμά σου και τον σύνδεσμο παραλαβής την ημέρα που επέλεξες, γύρω στις 8 το πρωί στη ζώνη ώρας σου.",
    keep: "Μπορείς να γράψεις τον κωδικό και σε κάρτα. Όποιος έχει τον κωδικό μπορεί να παραλάβει το δώρο μία φορά. Δώσε τον μόνο στον παραλήπτη.",
    decline: "Αν ο παραλήπτης έχει ήδη Premium, μπορεί να αρνηθεί το δώρο και θα σου επιστρέψουμε τα χρήματα. Αν έχεις απορίες, απάντησε σε αυτό το email.",
    refund: "Σου επιστρέψαμε τα χρήματα για το δώρο", why: "Ο παραλήπτης είχε ήδη Premium και αρνήθηκε το δώρο. Σου επιστρέψαμε ολόκληρο το ποσό.",
    refundTime: "Η επιστροφή συνήθως εμφανίζεται στην κάρτα που χρησιμοποίησες σε 5 έως 10 εργάσιμες ημέρες.",
    give: "Χάρισε το Tigertest Premium", who: "Γνωρίζεις κάποιον που ετοιμάζεται για εξετάσεις;", pitch: "Βοήθησέ τον να εξασκηθεί περισσότερο. Διάλεξε ημέρα παράδοσης και γράψε ένα προσωπικό μήνυμα.", send: "Στείλε δώρο", resume: "Ευχαριστούμε που μελετάς με το Tigertest. Μπορείς να συνεχίσεις από εκεί που σταμάτησες.",
  },
};

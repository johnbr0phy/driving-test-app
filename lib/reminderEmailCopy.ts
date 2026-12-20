import { createT, type Language } from "@/i18n";
import { EMAIL_INBOX, inboxLabel, type InboxCopy } from "@/lib/email-inbox";
import { type EmailVoice, emailExamName } from "@/lib/email-voice";
import { emailLanguage } from "@/lib/emailLanguage";
import { examPremiumBullets } from "@/lib/examPaywallCopy";
import { practiceLabel } from "@/lib/practiceLabel";
import { EXAMS_V2 } from "@/lib/v2/registry";

export const REMINDER_CAMPAIGNS = {
  firstTestReminder: "first_test_reminder",
  secondTestNudge: "second_test_nudge",
  paywallAbandon: "paywall_abandon",
  reengagement: "reengagement",
  superAmazingUnlocked: "super_amazing",
  inactiveShareRequest: "inactive_share",
};
export type ReminderKey = keyof typeof REMINDER_CAMPAIGNS;

type Message = [heading: string, preview: string, intro: string, detail: string];

type Copy = Record<ReminderKey, Message> & {
  sat: string;
  statsNote: string;
  plan: string;
  training: string;
  dmv: [safety: string, laws: string, count: string];
  fireworks: string;
  visit: string;
  regards: string;
  thanks: string;
};

export function reminderCopy(locale: unknown) {
  const lang = emailLanguage(locale);
  return lang === "en" ? null : { lang, copy: COPY[lang], t: createT(lang) };
}

/** The heading also serves as the localized subject, prefixed by the event exam. */
export function reminderInbox(key: ReminderKey, v: EmailVoice, lang: Language, feature?: string): InboxCopy {
  const local = reminderCopy(lang);
  if (!local) return EMAIL_INBOX[key](v, feature);
  const [heading, preheader] = local.copy[key];
  const name = v.id === "unknown" ? "" : inboxLabel(practiceLabel(emailExamName(v, lang)), "", 67 - [...heading].length);
  return { subject: name ? `${name} · ${heading}` : heading, preheader };
}

/** Never echo an old English label into a translated message. */
export function localizedPaywallName(itemId: string, lang: Language): string | undefined {
  const local = reminderCopy(lang);
  if (!local) return;
  const { t, copy } = local;
  if (itemId === "set_3") return copy.dmv[0];
  if (itemId === "set_4") return copy.dmv[1];
  if (itemId.endsWith("community_wrong_questions")) return t("dashboard.freeBottomCommonMistakes");
  if (itemId.endsWith("full_stats") || itemId.endsWith("stats_question_list")) return t("paywall.featureNames.full_stats");
  const test = /(?:^|_)test_(\d+)$/.exec(itemId);
  if (test) {
    const number = itemId === "test_3" ? "C" : itemId === "test_4" ? "D" : test[1];
    return `${t("testCard.test")} ${number}`;
  }
  const set = /(?:^|_)set_(\d+)$/.exec(itemId);
  if (set) return `${copy.training} ${set[1]}`;
  if (itemId.includes("_drill_")) return copy.training;
  return "Tigertest Premium";
}

/**
 * The English voice already contains escaped HTML. Other languages use the
 * site's translated benefits. V2 names the actual locked steps by count and
 * test number, never a paid study plan or the DMV's benefits.
 */
export function emailPremiumBenefits(v: EmailVoice, lang: Language): string[] {
  if (!v.hasPremium) return [];
  const local = reminderCopy(lang);
  if (!local) return v.premiumBenefits;
  const { t, copy } = local;
  const v2 = EXAMS_V2.find(e => e.id === v.id);
  const items = v.id === "dmv"
    ? [
        `${copy.dmv[0]}, ${copy.dmv[1]} (${copy.dmv[2]})`,
        `${t("footer.practiceTests")} C, D`,
        t("paywall.featureNames.full_stats"),
      ]
    : v2
      ? [
          ...(v2.premium?.lockedDrills.length ? [`${copy.training} (${v2.premium.lockedDrills.length})`] : []),
          ...(v2.premium?.lockedTests ?? []).map(n => `${t("testCard.test")} ${n}`),
        ]
      : examPremiumBullets({ id: v.id, shortName: emailExamName(v, lang) }, lang).slice(0, -2);
  return items.map(item => item.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"));
}

const COPY: Record<Exclude<Language, "en">, Copy> = {
  hu: {
    firstTestReminder: ["Próbálj ki egy gyakorlótesztet", "Az eredményed segít eldönteni, mit érdemes átismételned.", "Már elkezdtél gyakorolni. Egy teljes teszt megmutatja, melyik témára érdemes több időt szánnod.", "Az áttekintő oldalon válassz egy elérhető tesztet, majd nézd át a válaszaidat."],
    secondTestNudge: ["Hogyan tovább az első teszt után?", "Nézd át a válaszaidat, majd gyakorolj egy témakört.", "A gyakorlóteszt eredménye támpont a tanuláshoz, nem hivatalos vizsgaeredmény.", "Nézd meg, hol hibáztál. Gyakorolj egy témakört, majd próbálj ki egy újabb tesztet, amikor készen állsz."],
    paywallAbandon: ["Mit kínál a Premium?", "Döntés előtt nézd meg, mit kapsz és mennyiért.", "Nemrég megnézted a következő Premium funkciót.", "Fizetés előtt ellenőrizd az aktuális árat és a fizetési feltételeket."],
    reengagement: ["Folytasd a gyakorlást", "Ha van pár perced, válassz egy rövid feladatot.", "Lenne kedved újra gyakorolni? Ott folytathatod, ahol abbahagytad.", "Válassz egy gyakorlótesztet vagy egy rövidebb feladatsort."],
    superAmazingUnlocked: ["Minden lépést teljesítettél!", "Nyisd meg az áttekintő oldalt, és nézd meg a tűzijátékot.", "Gratulálok! Az összes lépést teljesítetted, így kiérdemelted a tűzijátékot.", "Az áttekintő oldalon bármikor be- és kikapcsolhatod. Akkor is megmarad, ha újra megoldasz egy tesztet."],
    inactiveShareRequest: ["Milyen volt a gyakorlás?", "Írd meg a véleményed, vagy ajánld a Tigertestet egy barátodnak.", "Mi segített a tanulásban, és min változtatnál? Válaszolj erre a levélre, örömmel olvasnám.", "Ha hasznosnak találtad a Tigertestet, ajánld egy barátodnak is. Te pedig bármikor visszatérhetsz gyakorolni."],
    sat: "A teszt 2 óra 14 percig tart, ehhez jön még egy 10 perces szünet. Ha kevesebb időd van, gyakorolj egy témakört.",
    statsNote: "A teljes statisztikához fizetős hozzáférésre lehet szükség.", plan: "Az ingyenes tanulási terv és a hibajegyzetek megnyitása",
    training: "Gyakorló feladatsorok", dmv: ["Biztonság és vészhelyzetek", "Állami közlekedési szabályok", "100 kérdés"],
    fireworks: "Megnézem a tűzijátékot", visit: "A Tigertest megnyitása", regards: "Sok sikert!", thanks: "Köszönöm, hogy a Tigertestet használod!",
  },
  es: {
    firstTestReminder: ["Prueba un examen de práctica", "Usa el resultado para decidir qué tema repasar.", "Ya has empezado a practicar. Un examen completo te ayudará a decidir qué estudiar después.", "Elige un examen disponible en tu panel y revisa tus respuestas al terminar."],
    secondTestNudge: ["Tu próximo paso", "Revisa las respuestas y elige un tema u otro examen.", "El resultado de práctica te sirve de guía. No es una nota oficial.", "Revisa tus errores, practica un tema y haz otro examen cuando quieras."],
    paywallAbandon: ["¿Qué incluye Premium?", "Consulta las funciones y el precio actual antes de decidir.", "Hace poco consultaste esta función de Premium.", "Comprueba el precio actual y las condiciones de pago antes de comprar."],
    reengagement: ["Sigue practicando", "Cuando tengas un momento, elige una actividad corta.", "¿Te apetece volver a practicar? Puedes continuar donde lo dejaste.", "Elige un examen de práctica o una sesión más corta."],
    superAmazingUnlocked: ["¡Completaste todos los pasos!", "Abre tu panel para ver los fuegos artificiales.", "¡Enhorabuena! Completaste todos los pasos del panel y te ganaste los fuegos artificiales.", "Puedes activarlos y desactivarlos en tu panel. Seguirán disponibles aunque repitas un examen."],
    inactiveShareRequest: ["¿Qué tal te fue la práctica?", "Cuéntame tu experiencia o recomienda Tigertest a un amigo.", "¿Qué te ayudó y qué podría mejorar? Responde a este correo para contármelo.", "Si Tigertest te sirvió, compártelo con un amigo. Puedes volver a practicar cuando quieras."],
    sat: "Reserva 2 horas y 14 minutos para el examen, más 10 minutos de descanso. Si tienes menos tiempo, practica una sola habilidad.",
    statsNote: "Las estadísticas completas pueden requerir acceso de pago.", plan: "Abrir el plan de estudio y el cuaderno de errores gratuitos",
    training: "Bloques de ejercicios", dmv: ["Seguridad y emergencias", "Leyes estatales", "100 preguntas"],
    fireworks: "Ver los fuegos artificiales", visit: "Visitar Tigertest", regards: "¡Mucha suerte!", thanks: "Gracias por usar Tigertest,",
  },
  de: {
    firstTestReminder: ["Probiere einen Übungstest aus", "Dein Ergebnis hilft dir bei der Wahl des nächsten Themas.", "Du hast schon mit dem Üben angefangen. Ein ganzer Test zeigt dir, welches Thema du als Nächstes wiederholen könntest.", "Wähle in deiner Übersicht einen verfügbaren Test aus und geh danach deine Antworten durch."],
    secondTestNudge: ["Dein nächster Lernschritt", "Schau dir deine Antworten an und wähle die nächste Übung.", "Dein Übungsergebnis dient zur Orientierung. Es ist kein offizielles Prüfungsergebnis.", "Schau dir deine Fehler an, übe ein Thema und mach einen weiteren Test, wenn du so weit bist."],
    paywallAbandon: ["Was bietet Premium?", "Prüfe die Funktionen und den aktuellen Preis, bevor du dich entscheidest.", "Du hast dir vor Kurzem diese Premium-Funktion angesehen.", "Vor dem Kauf siehst du den aktuellen Preis und die Zahlungsbedingungen."],
    reengagement: ["Übe weiter", "Schon ein paar Minuten reichen für eine kurze Übung.", "Lust auf eine weitere Runde? Du kannst jederzeit weiterüben.", "Wähle einen Übungstest oder eine kürzere Lerneinheit."],
    superAmazingUnlocked: ["Du hast alle Schritte geschafft!", "Öffne deine Übersicht und sieh dir das Feuerwerk an.", "Glückwunsch! Du hast alle Schritte in deiner Übersicht abgeschlossen und dir das Feuerwerk verdient.", "Du kannst es dort ein- und ausschalten. Auch wenn du einen Test wiederholst, bleibt es freigeschaltet."],
    inactiveShareRequest: ["Wie lief das Üben?", "Schreib mir oder empfiehl Tigertest weiter.", "Was hat dir geholfen, und was könnte besser sein? Antworte einfach auf diese E-Mail.", "Wenn dir Tigertest geholfen hat, erzähl deinen Freunden davon. Du kannst jederzeit weiterüben."],
    sat: "Plane 2 Stunden und 14 Minuten für den Test und 10 Minuten für die Pause ein. Für eine kürzere Einheit kannst du eine einzelne Fähigkeit trainieren.",
    statsNote: "Die vollständige Statistik kann kostenpflichtig sein.", plan: "Kostenlosen Lernplan und Fehlerheft öffnen",
    training: "Übungseinheiten", dmv: ["Sicherheit und Notfälle", "Gesetze des Bundesstaats", "100 Fragen"],
    fireworks: "Feuerwerk ansehen", visit: "Zu Tigertest", regards: "Viel Erfolg!", thanks: "Danke, dass du Tigertest nutzt!",
  },
  fr: {
    firstTestReminder: ["Essaie un examen blanc", "Ton résultat peut t'aider à choisir un sujet à revoir.", "Tu as déjà commencé à t'entraîner. Un examen complet peut t'aider à décider quoi réviser ensuite.", "Choisis un test disponible dans ton tableau de bord, puis relis tes réponses."],
    secondTestNudge: ["La prochaine étape", "Relis tes réponses, puis choisis un sujet ou un autre test.", "Ton résultat d'entraînement est un repère pour tes révisions. Ce n'est pas une note officielle.", "Revois tes erreurs, travaille un sujet, puis fais un autre test quand tu le souhaites."],
    paywallAbandon: ["Que propose Premium ?", "Vérifie les fonctionnalités et le tarif avant de décider.", "Tu as récemment consulté cette fonctionnalité Premium.", "Vérifie le prix actuel et les modalités de paiement avant l'achat."],
    reengagement: ["Reprends ton entraînement", "Quelques minutes suffisent pour un exercice.", "Envie de reprendre ? Tu peux continuer à ton rythme.", "Choisis un examen blanc ou une séance plus courte."],
    superAmazingUnlocked: ["Tu as terminé toutes les étapes !", "Ouvre ton tableau de bord pour voir le feu d'artifice.", "Bravo ! Tu as terminé toutes les étapes du tableau de bord. Tu as bien mérité ce feu d'artifice.", "Tu peux l'activer ou le désactiver dans ton tableau de bord. Il reste disponible même si tu refais un test."],
    inactiveShareRequest: ["Comment s'est passé l'entraînement ?", "Donne-moi ton avis ou parle de Tigertest à un proche.", "Qu'est-ce qui t'a aidé et que pourrais-je améliorer ? Réponds à ce message pour me le dire.", "Si Tigertest t'a été utile, parles-en à un ami. Tu peux reprendre tes révisions à tout moment."],
    sat: "Prévois 2 h 14 pour le test et 10 minutes de pause. Pour une séance plus courte, travaille une seule compétence.",
    statsNote: "Les statistiques complètes peuvent nécessiter un accès payant.", plan: "Ouvrir le plan d'étude et le carnet d'erreurs gratuits",
    training: "Séries d'exercices", dmv: ["Sécurité et urgences", "Lois de l'État", "100 questions"],
    fireworks: "Voir le feu d'artifice", visit: "Voir Tigertest", regards: "Bon courage !", thanks: "Merci d'utiliser Tigertest !",
  },
  vi: {
    firstTestReminder: ["Làm một bài thi thử", "Dựa vào kết quả để chọn chủ đề cần ôn.", "Bạn đã bắt đầu luyện tập. Làm trọn một bài thi thử có thể giúp bạn chọn nội dung cần ôn tiếp.", "Chọn một bài thi có sẵn trên trang chính rồi xem lại các câu trả lời sau khi làm xong."],
    secondTestNudge: ["Bước ôn tập tiếp theo", "Xem lại đáp án rồi chọn một chủ đề hoặc bài thi khác.", "Kết quả thi thử giúp bạn lên kế hoạch ôn tập và không phải là điểm thi chính thức.", "Xem lại những câu bạn làm sai, luyện một chủ đề rồi thử làm bài khác khi bạn sẵn sàng."],
    paywallAbandon: ["Premium có gì?", "Xem các tính năng và giá hiện tại trước khi quyết định.", "Gần đây bạn đã xem tính năng Premium này.", "Hãy kiểm tra giá hiện tại và thông tin thanh toán trước khi mua."],
    reengagement: ["Tiếp tục luyện tập", "Chỉ cần vài phút là bạn có thể làm một bài tập ngắn.", "Bạn muốn luyện tập thêm không? Bạn có thể tiếp tục bất cứ khi nào thuận tiện.", "Chọn một bài thi thử hoặc một buổi luyện tập ngắn hơn."],
    superAmazingUnlocked: ["Bạn đã hoàn thành mọi bước!", "Mở trang chính để xem pháo hoa.", "Chúc mừng bạn đã hoàn thành tất cả các bước trên trang chính và mở khóa màn pháo hoa!", "Bạn có thể bật hoặc tắt pháo hoa trên trang chính. Dù làm lại bài thi, bạn vẫn có thể xem pháo hoa."],
    inactiveShareRequest: ["Bạn thấy việc luyện tập thế nào?", "Chia sẻ ý kiến với tôi hoặc giới thiệu Tigertest cho bạn bè.", "Điều gì giúp ích cho bạn và tôi có thể cải thiện điều gì? Hãy trả lời email này để cho tôi biết.", "Nếu thấy Tigertest hữu ích, hãy giới thiệu cho bạn bè. Bạn có thể quay lại luyện tập bất cứ lúc nào."],
    sat: "Hãy dành 2 giờ 14 phút làm bài và thêm 10 phút nghỉ giải lao. Nếu có ít thời gian, bạn có thể luyện riêng một kỹ năng.",
    statsNote: "Bạn có thể cần trả phí để xem thống kê đầy đủ.", plan: "Mở kế hoạch học tập và sổ ghi lỗi miễn phí",
    training: "Bộ bài tập", dmv: ["An toàn và tình huống khẩn cấp", "Luật tiểu bang", "100 câu hỏi"],
    fireworks: "Xem pháo hoa", visit: "Truy cập Tigertest", regards: "Chúc bạn học tốt!", thanks: "Cảm ơn bạn đã dùng Tigertest!",
  },
  ko: {
    firstTestReminder: ["모의고사에 도전해 보세요", "결과를 보고 복습할 주제를 골라 보세요.", "연습을 시작하셨군요. 모의고사 한 회를 끝까지 풀어 보면 어떤 부분을 더 공부할지 정하는 데 도움이 됩니다.", "대시보드에서 응시 가능한 모의고사를 선택하고, 다 푼 뒤에 답을 확인해 보세요."],
    secondTestNudge: ["다음 학습 단계", "답을 확인하고 주제별 연습이나 다른 모의고사를 선택하세요.", "연습 결과는 학습에 참고할 수 있는 자료이며 공식 점수는 아닙니다.", "틀린 문제를 복습하고 한 가지 주제를 연습한 뒤 준비되면 다른 모의고사를 풀어 보세요."],
    paywallAbandon: ["Premium으로 무엇을 할 수 있나요?", "결정하기 전에 기능과 현재 가격을 확인하세요.", "최근에 아래 Premium 기능을 살펴보셨습니다.", "구매 전에 결제 화면에서 현재 가격과 결제 정보를 확인하세요."],
    reengagement: ["이어서 연습해 보세요", "시간이 날 때 짧은 연습부터 시작해 보세요.", "다시 연습해 볼까요? 언제든지 이어서 공부할 수 있습니다.", "모의고사를 풀거나 짧게 연습할 주제를 골라 보세요."],
    superAmazingUnlocked: ["모든 단계를 완료했어요!", "대시보드에서 불꽃놀이를 확인해 보세요.", "축하합니다! 대시보드의 모든 단계를 완료해 불꽃놀이가 열렸습니다.", "대시보드에서 언제든지 불꽃놀이를 켜거나 끌 수 있습니다. 모의고사를 다시 풀어도 사라지지 않습니다."],
    inactiveShareRequest: ["연습은 어떠셨나요?", "의견을 보내 주시거나 친구에게 Tigertest를 소개해 주세요.", "무엇이 도움이 되었고 어떤 점을 개선하면 좋을지 이 메일에 답장으로 알려 주세요.", "Tigertest가 유용했다면 친구에게도 소개해 주세요. 연습은 언제든지 이어서 할 수 있습니다."],
    sat: "시험 시간은 2시간 14분이며 쉬는 시간 10분이 추가됩니다. 시간이 부족하다면 한 가지 유형만 연습해 보세요.",
    statsNote: "전체 통계는 유료로 제공될 수 있습니다.", plan: "무료 학습 계획과 오답 노트 열기",
    training: "연습 세트", dmv: ["안전 및 비상 상황", "주 법규", "100문제"],
    fireworks: "불꽃놀이 보기", visit: "Tigertest 방문하기", regards: "응원합니다!", thanks: "Tigertest를 이용해 주셔서 감사합니다.",
  },
  zh: {
    firstTestReminder: ["试试做一套模拟题", "根据练习结果决定接下来要复习的内容。", "你已经开始练习了。做完一整套模拟题，可以帮你找出需要重点复习的内容。", "在主页选择一套可用的模拟题，完成后再回顾你的答案。"],
    secondTestNudge: ["下一步怎么学？", "回顾作答情况，再选择一个专题或另一套模拟题。", "练习结果仅供复习时参考，不是正式考试成绩。", "先复习错题，选一个专题练习，准备好后再做另一套题。"],
    paywallAbandon: ["Premium 有哪些功能？", "决定前请先查看包含的功能和当前价格。", "你最近查看了以下 Premium 功能。", "购买前请在结账页面确认当前价格和付款详情。"],
    reengagement: ["继续练习", "有几分钟空闲时，可以做一道练习题。", "想再练一练吗？你随时都可以回来继续学习。", "你可以做一套模拟题，也可以选择时间较短的专题练习。"],
    superAmazingUnlocked: ["你完成了所有步骤！", "打开主页，看看为你绽放的烟花。", "恭喜你完成了主页上的所有步骤，解锁了烟花效果！", "你可以在主页随时打开或关闭烟花效果。即使重做试题，烟花也会保留。"],
    inactiveShareRequest: ["练习体验怎么样？", "欢迎回复邮件分享你的看法，或把 Tigertest 推荐给朋友。", "哪些内容对你有帮助？还有哪些地方可以改进？欢迎直接回复这封邮件告诉我。", "如果 Tigertest 对你有帮助，请把它推荐给朋友。你随时都可以回来继续练习。"],
    sat: "考试用时 2 小时 14 分钟，另有 10 分钟休息时间。时间有限的话，可以只练习一项技能。",
    statsNote: "查看完整统计数据可能需要付费。", plan: "打开免费的学习计划和错题本",
    training: "专项练习", dmv: ["安全与紧急情况", "州法规", "100 道题"],
    fireworks: "看烟花", visit: "访问 Tigertest", regards: "祝你学习顺利！", thanks: "感谢你使用 Tigertest！",
  },
  ja: {
    firstTestReminder: ["練習テストを受けてみましょう", "結果を参考に、次に復習する分野を選べます。", "練習を始めたら、テストを一通り解いてみましょう。次に勉強する分野が見えてきます。", "ダッシュボードから受けられるテストを選び、終わったら解答を見直しましょう。"],
    secondTestNudge: ["次の学習ステップ", "解答を確認し、練習する分野や次のテストを選びましょう。", "練習結果は学習の目安です。公式の試験結果ではありません。", "間違えた問題を見直し、分野を一つ選んで練習してから、次のテストに挑戦しましょう。"],
    paywallAbandon: ["Premiumでできること", "お申し込みの前に、機能と現在の料金をご確認ください。", "先日ご覧になったPremiumの機能はこちらです。", "購入前に決済画面で現在の料金とお支払いの詳細をご確認ください。"],
    reengagement: ["練習を再開しましょう", "少し時間があるときに、短い練習から始められます。", "もう一度練習してみませんか？いつでも続きから取り組めます。", "練習テストを受けるか、短い練習問題を選びましょう。"],
    superAmazingUnlocked: ["すべてのステップを達成しました！", "ダッシュボードを開いて花火を見てみましょう。", "おめでとうございます！ダッシュボードの全ステップを終えて、花火が見られるようになりました。", "花火の表示はダッシュボードでいつでも切り替えられます。再受験しても花火はなくなりません。"],
    inactiveShareRequest: ["練習はいかがでしたか？", "ご感想をお聞かせください。お友達へのご紹介も歓迎します。", "どこが役に立ちましたか？改善してほしい点はありますか？このメールへの返信でぜひお聞かせください。", "Tigertestが役に立ったら、お友達にもご紹介ください。練習はいつでも再開できます。"],
    sat: "テストは2時間14分で、別に10分の休憩があります。時間がないときは、一つの分野に絞って練習できます。",
    statsNote: "詳しい成績の確認には料金がかかる場合があります。", plan: "無料の学習計画と間違いノートを開く",
    training: "分野別練習", dmv: ["安全と緊急時の対応", "州法", "100問"],
    fireworks: "花火を見る", visit: "Tigertestを開く", regards: "応援しています！", thanks: "Tigertestをご利用いただきありがとうございます。",
  },
  it: {
    firstTestReminder: ["Fai una simulazione", "Usa il risultato per scegliere cosa ripassare.", "Hai già iniziato a esercitarti. Una prova completa può aiutarti a capire quali argomenti ripassare.", "Scegli una prova disponibile nella tua dashboard e rileggi le risposte quando hai finito."],
    secondTestNudge: ["Il prossimo passo", "Rivedi le risposte e scegli un argomento o un'altra prova.", "Il risultato della simulazione è indicativo e non è un voto ufficiale.", "Rivedi gli errori, esercitati su un argomento e fai un'altra prova quando vuoi."],
    paywallAbandon: ["Cosa include Premium?", "Controlla le funzionalità e il prezzo attuale prima di decidere.", "Di recente hai dato un'occhiata a questa funzionalità Premium.", "Prima dell'acquisto controlla il prezzo attuale e le modalità di pagamento."],
    reengagement: ["Riprendi a esercitarti", "Se hai pochi minuti, scegli un esercizio breve.", "Ti va di fare un'altra sessione? Puoi riprendere a studiare quando vuoi.", "Scegli una simulazione o una sessione più breve."],
    superAmazingUnlocked: ["Hai completato tutti i passaggi!", "Apri la dashboard per vedere i fuochi d'artificio.", "Complimenti! Hai completato tutti i passaggi nella dashboard e sbloccato i fuochi d'artificio.", "Puoi attivarli e disattivarli dalla dashboard. Rimarranno disponibili anche se ripeti una prova."],
    inactiveShareRequest: ["Come sono andate le esercitazioni?", "Scrivimi cosa ne pensi o consiglia Tigertest a un amico.", "Cosa ti ha aiutato e cosa potrei migliorare? Rispondi a questa email per farmelo sapere.", "Se Tigertest ti è stato utile, condividilo con un amico. Puoi tornare a esercitarti quando vuoi."],
    sat: "Considera 2 ore e 14 minuti per la prova e altri 10 minuti per la pausa. Se hai meno tempo, esercitati su una sola abilità.",
    statsNote: "Le statistiche complete potrebbero essere a pagamento.", plan: "Apri il piano di studio e il quaderno degli errori gratuiti",
    training: "Serie di esercizi", dmv: ["Sicurezza ed emergenze", "Leggi statali", "100 domande"],
    fireworks: "Guarda i fuochi d'artificio", visit: "Visita Tigertest", regards: "In bocca al lupo!", thanks: "Grazie per aver usato Tigertest!",
  },
  pl: {
    firstTestReminder: ["Spróbuj rozwiązać test próbny", "Wynik pomoże Ci wybrać temat do powtórki.", "Pierwsze ćwiczenia już za Tobą. Pełny test pomoże Ci zdecydować, co warto jeszcze powtórzyć.", "Wybierz dostępny test w swoim panelu, a po zakończeniu przejrzyj odpowiedzi."],
    secondTestNudge: ["Twój kolejny krok", "Przejrzyj odpowiedzi i wybierz temat lub kolejny test.", "Wynik próbny to wskazówka do nauki. Nie jest oficjalnym wynikiem egzaminu.", "Sprawdź błędy, przećwicz jeden temat i podejdź do kolejnego testu, gdy zechcesz."],
    paywallAbandon: ["Co obejmuje Premium?", "Przed podjęciem decyzji sprawdź funkcje i aktualną cenę.", "Oto ostatnio przeglądana funkcja Premium.", "Przed zakupem sprawdź aktualną cenę i warunki płatności."],
    reengagement: ["Wróć do ćwiczeń", "Gdy masz kilka minut, wybierz krótkie ćwiczenie.", "Masz ochotę jeszcze poćwiczyć? Możesz wrócić do nauki w dowolnym momencie.", "Wybierz test próbny lub krótszy zestaw ćwiczeń."],
    superAmazingUnlocked: ["Wszystkie kroki za Tobą!", "Otwórz panel, żeby zobaczyć fajerwerki.", "Gratulacje! Wszystkie kroki w Twoim panelu są już ukończone. Czas na fajerwerki!", "Możesz je włączać i wyłączać w panelu. Nawet gdy powtórzysz test, fajerwerki będą nadal dostępne."],
    inactiveShareRequest: ["Jak Ci się ćwiczyło?", "Napisz, co o tym myślisz, lub poleć Tigertest znajomym.", "Co Ci pomogło i co mogę poprawić? Odpowiedz na tę wiadomość i daj mi znać.", "Jeśli Tigertest Ci się przydał, poleć go znajomym. Do ćwiczeń możesz wrócić w każdej chwili."],
    sat: "Zarezerwuj 2 godziny i 14 minut na test i dodatkowe 10 minut na przerwę. Jeśli masz mniej czasu, przećwicz jedną umiejętność.",
    statsNote: "Dostęp do pełnych statystyk może wymagać opłaty.", plan: "Otwórz bezpłatny plan nauki i zeszyt błędów",
    training: "Zestawy ćwiczeń", dmv: ["Bezpieczeństwo i sytuacje awaryjne", "Przepisy stanowe", "100 pytań"],
    fireworks: "Zobacz fajerwerki", visit: "Odwiedź Tigertest", regards: "Powodzenia!", thanks: "Dziękuję za korzystanie z Tigertest!",
  },
  nl: {
    firstTestReminder: ["Probeer een oefentoets", "Gebruik je resultaat om te kiezen wat je wilt herhalen.", "Je bent al begonnen met oefenen. Met een volledige toets ontdek je welk onderwerp je nog wilt oefenen.", "Kies een beschikbare toets in je overzicht en bekijk daarna je antwoorden."],
    secondTestNudge: ["Je volgende stap", "Bekijk je antwoorden en kies een onderwerp of een nieuwe toets.", "Je oefenresultaat helpt je bij het leren. Het is geen officiële uitslag.", "Bekijk je fouten, oefen één onderwerp en doe een volgende toets als je eraan toe bent."],
    paywallAbandon: ["Wat biedt Premium?", "Bekijk de functies en de actuele prijs voordat je beslist.", "Je hebt onlangs deze Premium-functie bekeken.", "Controleer de actuele prijs en betaalgegevens voordat je afrekent."],
    reengagement: ["Ga verder met oefenen", "Een paar minuten is al genoeg voor een korte oefening.", "Zin om weer te oefenen? Je kunt op elk moment verdergaan.", "Kies een oefentoets of een kortere oefensessie."],
    superAmazingUnlocked: ["Je hebt alle stappen voltooid!", "Open je overzicht om het vuurwerk te zien.", "Gefeliciteerd! Je hebt alle stappen in je overzicht afgerond. Dat vuurwerk heb je verdiend.", "Je kunt het in je overzicht aan- of uitzetten. Ook als je een toets opnieuw doet, blijft het beschikbaar."],
    inactiveShareRequest: ["Hoe ging het oefenen?", "Stuur me je reactie of vertel een vriend over Tigertest.", "Wat hielp je en wat kan er beter? Laat het me weten door deze e-mail te beantwoorden.", "Heeft Tigertest je geholpen? Deel het dan met een vriend. Je kunt altijd verder oefenen."],
    sat: "Reken op 2 uur en 14 minuten voor de toets en 10 minuten pauze. Heb je minder tijd, oefen dan één vaardigheid.",
    statsNote: "Voor volledige statistieken moet je mogelijk betalen.", plan: "Gratis studieplan en foutennotitieboek openen",
    training: "Oefensets", dmv: ["Veiligheid en noodgevallen", "Wetten van de staat", "100 vragen"],
    fireworks: "Bekijk het vuurwerk", visit: "Naar Tigertest", regards: "Veel succes!", thanks: "Bedankt dat je Tigertest gebruikt!",
  },
  pt: {
    firstTestReminder: ["Experimenta um teste de treino", "Usa o resultado para escolher o que estudar a seguir.", "Já começaste a praticar. Um teste completo pode ajudar-te a perceber que matéria deves rever.", "Escolhe um teste disponível no teu painel e revê as respostas no fim."],
    secondTestNudge: ["O teu próximo passo", "Revê as respostas e escolhe um tema ou outro teste.", "O resultado do treino serve de orientação. Não é uma classificação oficial.", "Revê os erros, pratica um tema e experimenta outro teste quando quiseres."],
    paywallAbandon: ["O que inclui o Premium?", "Consulta as funcionalidades e o preço atual antes de decidires.", "Consultaste recentemente esta funcionalidade Premium.", "Confirma o preço atual e as condições de pagamento antes da compra."],
    reengagement: ["Continua a praticar", "Se tiveres alguns minutos, escolhe um exercício curto.", "Queres voltar a praticar? Podes retomar o estudo ao teu ritmo.", "Escolhe um teste de treino ou uma sessão mais curta."],
    superAmazingUnlocked: ["Concluíste todos os passos!", "Abre o teu painel para ver o fogo de artifício.", "Parabéns! Concluíste todos os passos no teu painel e desbloqueaste o fogo de artifício.", "Podes ativá-lo ou desativá-lo no painel. Mesmo que repitas um teste, continua disponível."],
    inactiveShareRequest: ["Como correu o treino?", "Envia-me a tua opinião ou recomenda o Tigertest a um amigo.", "O que te ajudou e o que posso melhorar? Responde a este email para me contares.", "Se o Tigertest te ajudou, partilha-o com um amigo. Podes voltar a praticar quando quiseres."],
    sat: "Reserva 2 horas e 14 minutos para o teste e mais 10 minutos para o intervalo. Se tiveres menos tempo, pratica uma só competência.",
    statsNote: "O acesso às estatísticas completas pode ser pago.", plan: "Abrir o plano de estudo e o caderno de erros gratuitos",
    training: "Conjuntos de exercícios", dmv: ["Segurança e emergências", "Leis estaduais", "100 perguntas"],
    fireworks: "Ver o fogo de artifício", visit: "Visitar o Tigertest", regards: "Boa sorte!", thanks: "Obrigado por usares o Tigertest!",
  },
  sv: {
    firstTestReminder: ["Prova ett övningsprov", "Använd resultatet för att välja vad du ska repetera.", "Du har redan börjat öva. Ett helt prov hjälper dig att se vad du kan behöva träna mer på.", "Välj ett tillgängligt prov i översikten och gå igenom dina svar när du är klar."],
    secondTestNudge: ["Ditt nästa steg", "Gå igenom svaren och välj ett ämne eller ett nytt prov.", "Övningsresultatet ger dig vägledning. Det är inget officiellt provresultat.", "Titta på de frågor du svarade fel på, öva på ett ämne och gör ett nytt prov när du är redo."],
    paywallAbandon: ["Vad ingår i Premium?", "Se funktionerna och det aktuella priset innan du bestämmer dig.", "Du tittade nyligen på den här Premium-funktionen.", "Kontrollera priset och betalningsvillkoren i kassan innan du köper."],
    reengagement: ["Fortsätt öva", "Har du några minuter över kan du göra en kort övning.", "Vill du öva lite till? Du kan fortsätta när det passar dig.", "Välj ett övningsprov eller ett kortare träningspass."],
    superAmazingUnlocked: ["Du har klarat alla steg!", "Öppna översikten för att se fyrverkerierna.", "Grattis! Du har gjort alla steg i översikten och förtjänat fyrverkerierna.", "Du kan slå på och av dem i översikten. De finns kvar även om du gör om ett prov."],
    inactiveShareRequest: ["Hur gick det att öva?", "Skriv vad du tyckte eller tipsa en vän om Tigertest.", "Vad hjälpte dig och vad kan jag göra bättre? Svara gärna på det här mejlet och berätta.", "Om du fick hjälp av Tigertest får du gärna tipsa en vän. Du kan alltid komma tillbaka och öva mer."],
    sat: "Räkna med 2 timmar och 14 minuter för provet och 10 minuter för pausen. Har du mindre tid kan du öva på en enda färdighet.",
    statsNote: "Du kan behöva betala för fullständig statistik.", plan: "Öppna din kostnadsfria studieplan och dina felanteckningar",
    training: "Övningsserier", dmv: ["Säkerhet och nödsituationer", "Delstatslagar", "100 frågor"],
    fireworks: "Se fyrverkerierna", visit: "Besök Tigertest", regards: "Lycka till!", thanks: "Tack för att du använder Tigertest!",
  },
  da: {
    firstTestReminder: ["Tag en øveprøve", "Brug resultatet til at vælge, hvad du vil repetere.", "Du er allerede i gang med at øve dig. En hel prøve kan hjælpe dig med at se, hvilke emner du skal arbejde videre med.", "Vælg en tilgængelig prøve i din oversigt, og gennemgå dine svar bagefter."],
    secondTestNudge: ["Dit næste skridt", "Gennemgå dine svar, og vælg et emne eller en ny prøve.", "Resultatet af din øveprøve er vejledende. Det er ikke et officielt prøveresultat.", "Se på de spørgsmål, du svarede forkert på, øv dig på et emne, og tag en ny prøve, når du er klar."],
    paywallAbandon: ["Hvad får du med Premium?", "Se funktionerne og den aktuelle pris, før du beslutter dig.", "Du har for nylig kigget på denne Premium-funktion.", "Tjek prisen og betalingsvilkårene, før du køber."],
    reengagement: ["Fortsæt med at øve dig", "Har du et par minutter, kan du vælge en kort øvelse.", "Har du lyst til at øve dig igen? Du kan fortsætte, når det passer dig.", "Vælg en øveprøve eller en kortere øvelse."],
    superAmazingUnlocked: ["Du har gennemført alle trin!", "Åbn oversigten for at se fyrværkeriet.", "Tillykke! Du har gennemført alle trin i din oversigt og fortjent fyrværkeriet.", "Du kan slå det til og fra i oversigten. Det er stadig tilgængeligt, selvom du tager en prøve igen."],
    inactiveShareRequest: ["Hvordan gik det med øvelserne?", "Fortæl mig, hvad du synes, eller anbefal Tigertest til en ven.", "Hvad hjalp dig, og hvad kan jeg gøre bedre? Svar gerne på denne mail, og fortæl mig det.", "Hvis Tigertest hjalp dig, må du gerne dele det med en ven. Du kan altid komme tilbage og øve dig."],
    sat: "Afsæt 2 timer og 14 minutter til prøven plus 10 minutters pause. Har du mindre tid, kan du øve dig på én færdighed.",
    statsNote: "Du skal muligvis betale for at se alle statistikker.", plan: "Åbn din gratis studieplan og dine noter om fejl",
    training: "Øvelsessæt", dmv: ["Sikkerhed og nødsituationer", "Delstatslove", "100 spørgsmål"],
    fireworks: "Se fyrværkeriet", visit: "Besøg Tigertest", regards: "Held og lykke!", thanks: "Tak, fordi du bruger Tigertest!",
  },
  nb: {
    firstTestReminder: ["Ta en øvingsprøve", "Bruk resultatet til å velge hva du vil repetere.", "Du er allerede i gang med å øve. En hel prøve kan vise deg hvilke emner du bør jobbe mer med.", "Velg en tilgjengelig prøve i oversikten, og gå gjennom svarene etterpå."],
    secondTestNudge: ["Ditt neste steg", "Se over svarene og velg et emne eller en ny prøve.", "Resultatet fra øvingsprøven er veiledende. Det er ikke et offisielt eksamensresultat.", "Se på spørsmålene du svarte feil på, øv på ett emne og ta en ny prøve når du er klar."],
    paywallAbandon: ["Hva får du med Premium?", "Se på funksjonene og prisen før du bestemmer deg.", "Du har nylig sett på denne Premium-funksjonen.", "Sjekk gjeldende pris og betalingsvilkår før du kjøper."],
    reengagement: ["Fortsett å øve", "Har du noen minutter til overs, kan du ta en kort øvelse.", "Vil du øve litt mer? Du kan fortsette når det passer deg.", "Velg en øvingsprøve eller en kortere økt."],
    superAmazingUnlocked: ["Du har fullført alle stegene!", "Åpne oversikten for å se fyrverkeriet.", "Gratulerer! Du har fullført alle stegene i oversikten og fortjent fyrverkeriet.", "Du kan slå det av og på i oversikten. Det er fortsatt tilgjengelig selv om du tar en prøve på nytt."],
    inactiveShareRequest: ["Hvordan gikk øvingen?", "Fortell meg hva du synes, eller tips en venn om Tigertest.", "Hva hjalp deg, og hva kan jeg gjøre bedre? Svar gjerne på denne e-posten og fortell meg det.", "Hvis Tigertest hjalp deg, må du gjerne dele det med en venn. Du kan alltid komme tilbake og øve mer."],
    sat: "Sett av 2 timer og 14 minutter til prøven og 10 minutter til pause. Har du mindre tid, kan du øve på én ferdighet.",
    statsNote: "Du må kanskje betale for full statistikk.", plan: "Åpne den gratis studieplanen og feilnotatene dine",
    training: "Oppgavesett", dmv: ["Sikkerhet og nødssituasjoner", "Delstatslover", "100 spørsmål"],
    fireworks: "Se fyrverkeriet", visit: "Besøk Tigertest", regards: "Lykke til!", thanks: "Takk for at du bruker Tigertest!",
  },
  fi: {
    firstTestReminder: ["Kokeile harjoituskoetta", "Tulos auttaa valitsemaan seuraavan kerrattavan aiheen.", "Olet jo aloittanut harjoittelun. Kun teet kokonaisen harjoituskokeen, näet, mitä kannattaa vielä kerrata.", "Valitse yleisnäkymästä käytettävissä oleva koe ja käy lopuksi vastauksesi läpi."],
    secondTestNudge: ["Seuraava askel", "Käy vastauksesi läpi ja valitse aihe tai uusi koe.", "Harjoitustulos auttaa suunnittelemaan opiskelua. Se ei ole virallinen koetulos.", "Kertaa väärin menneet kysymykset, harjoittele yhtä aihetta ja tee uusi koe, kun olet valmis."],
    paywallAbandon: ["Mitä Premium sisältää?", "Tarkista ominaisuudet ja nykyinen hinta ennen päätöstä.", "Katsoit hiljattain tätä Premium-ominaisuutta.", "Tarkista ajantasainen hinta ja maksuehdot ennen ostamista."],
    reengagement: ["Jatka harjoittelua", "Muutamakin minuutti riittää lyhyeen harjoitukseen.", "Haluatko harjoitella lisää? Voit jatkaa opiskelua, kun sinulle sopii.", "Valitse harjoituskoe tai lyhyempi harjoitus."],
    superAmazingUnlocked: ["Olet suorittanut kaikki vaiheet!", "Avaa yleisnäkymä ja katso ilotulitus.", "Onneksi olkoon! Olet käynyt läpi kaikki yleisnäkymän vaiheet ja ansainnut ilotulituksen.", "Voit ottaa ilotulituksen käyttöön tai poistaa sen käytöstä yleisnäkymässä. Se säilyy, vaikka tekisit kokeen uudelleen."],
    inactiveShareRequest: ["Miten harjoittelu sujui?", "Kerro kokemuksestasi tai suosittele Tigertestiä ystävälle.", "Mikä auttoi sinua ja mitä voisin parantaa? Kerro siitä vastaamalla tähän viestiin.", "Jos Tigertestistä oli apua, kerro siitä ystävälle. Voit aina palata jatkamaan harjoittelua."],
    sat: "Varaa kokeeseen 2 tuntia ja 14 minuuttia sekä taukoon 10 minuuttia. Jos aikaa on vähemmän, voit harjoitella yhtä taitoa.",
    statsNote: "Täydet tilastot voivat olla maksullisia.", plan: "Avaa maksuton opiskelusuunnitelma ja virhemuistiinpanot",
    training: "Harjoitussarjat", dmv: ["Turvallisuus ja hätätilanteet", "Osavaltion lait", "100 kysymystä"],
    fireworks: "Katso ilotulitus", visit: "Siirry Tigertestiin", regards: "Onnea matkaan!", thanks: "Kiitos, että käytät Tigertestiä!",
  },
  ro: {
    firstTestReminder: ["Încearcă un test de antrenament", "Folosește rezultatul ca să alegi ce să recapitulezi.", "Ai început deja să exersezi. Un test complet te poate ajuta să alegi subiectele pe care să le mai studiezi.", "Alege un test disponibil din panou și verifică răspunsurile la final."],
    secondTestNudge: ["Următorul pas în pregătirea ta", "Verifică răspunsurile și alege un subiect sau un alt test.", "Rezultatul de la antrenament este orientativ. Nu este o notă oficială.", "Revezi întrebările la care ai greșit, exersează un subiect și încearcă alt test când dorești."],
    paywallAbandon: ["Ce include Premium?", "Vezi funcțiile și prețul actual înainte să te decizi.", "Ai consultat recent această funcție Premium.", "Verifică prețul actual și detaliile de plată înainte de a cumpăra."],
    reengagement: ["Continuă să exersezi", "Dacă ai câteva minute, poți alege un exercițiu scurt.", "Vrei să mai exersezi? Poți continua pregătirea în ritmul tău.", "Alege un test de antrenament sau o sesiune mai scurtă."],
    superAmazingUnlocked: ["Ai parcurs toți pașii!", "Deschide panoul ca să vezi artificiile.", "Felicitări! Ai parcurs toți pașii din panou și ai câștigat un foc de artificii.", "Poți porni și opri artificiile din panou. Rămân disponibile chiar dacă repeți un test."],
    inactiveShareRequest: ["Cum a mers pregătirea?", "Spune-mi ce părere ai sau recomandă Tigertest unui prieten.", "Ce te-a ajutat și ce aș putea îmbunătăți? Răspunde la acest e-mail ca să-mi spui.", "Dacă Tigertest ți-a fost de folos, recomandă-l unui prieten. Poți reveni oricând ca să exersezi."],
    sat: "Rezervă 2 ore și 14 minute pentru test și încă 10 minute pentru pauză. Dacă ai mai puțin timp, exersează o singură abilitate.",
    statsNote: "Accesul la statisticile complete poate necesita o plată.", plan: "Deschide gratuit planul de studiu și caietul de greșeli",
    training: "Seturi de exerciții", dmv: ["Siguranță și situații de urgență", "Legislația statului", "100 de întrebări"],
    fireworks: "Vezi artificiile", visit: "Mergi la Tigertest", regards: "Mult succes!", thanks: "Mulțumesc că folosești Tigertest!",
  },
  el: {
    firstTestReminder: ["Κάνε ένα δοκιμαστικό τεστ", "Το αποτέλεσμα θα σε βοηθήσει να επιλέξεις τι θα επαναλάβεις.", "Έχεις ήδη αρχίσει την εξάσκηση. Ένα ολόκληρο τεστ μπορεί να σου δείξει πού χρειάζεσαι περισσότερη μελέτη.", "Διάλεξε ένα διαθέσιμο τεστ στον πίνακά σου και δες τις απαντήσεις σου στο τέλος."],
    secondTestNudge: ["Το επόμενο βήμα σου", "Δες τις απαντήσεις σου και επίλεξε μια ενότητα ή ένα άλλο τεστ.", "Το αποτέλεσμα της εξάσκησης είναι ενδεικτικό και δεν αποτελεί επίσημη βαθμολογία.", "Δες πού έκανες λάθος, εξασκήσου σε μία ενότητα και δοκίμασε άλλο τεστ όταν θελήσεις."],
    paywallAbandon: ["Τι περιλαμβάνει το Premium;", "Δες τις δυνατότητες και την τρέχουσα τιμή πριν αποφασίσεις.", "Πρόσφατα είδες την παρακάτω δυνατότητα του Premium.", "Πριν από την αγορά έλεγξε την τρέχουσα τιμή και τους όρους πληρωμής."],
    reengagement: ["Συνέχισε την εξάσκηση", "Αν έχεις λίγα λεπτά, διάλεξε μια σύντομη άσκηση.", "Θέλεις να εξασκηθείς λίγο ακόμα; Μπορείς να συνεχίσεις όποτε σε βολεύει.", "Διάλεξε ένα δοκιμαστικό τεστ ή μια πιο σύντομη άσκηση."],
    superAmazingUnlocked: ["Ολοκλήρωσες όλα τα βήματα!", "Άνοιξε τον πίνακά σου για να δεις τα πυροτεχνήματα.", "Συγχαρητήρια! Ολοκλήρωσες όλα τα βήματα στον πίνακά σου και κέρδισες τα πυροτεχνήματα.", "Μπορείς να τα ενεργοποιείς και να τα απενεργοποιείς από τον πίνακα. Θα παραμείνουν διαθέσιμα ακόμα κι αν ξανακάνεις ένα τεστ."],
    inactiveShareRequest: ["Πώς πήγε η εξάσκηση;", "Πες μου τη γνώμη σου ή πρότεινε το Tigertest σε κάποιον φίλο.", "Τι σε βοήθησε και τι θα μπορούσα να βελτιώσω; Απάντησε σε αυτό το μήνυμα για να μου πεις.", "Αν σε βοήθησε το Tigertest, μοιράσου το με έναν φίλο. Μπορείς πάντα να επιστρέψεις για εξάσκηση."],
    sat: "Υπολόγισε 2 ώρες και 14 λεπτά για το τεστ και 10 λεπτά επιπλέον για διάλειμμα. Αν έχεις λιγότερο χρόνο, εξασκήσου σε μία δεξιότητα.",
    statsNote: "Η πρόσβαση στα πλήρη στατιστικά ενδέχεται να απαιτεί πληρωμή.", plan: "Άνοιξε δωρεάν το πρόγραμμα μελέτης και το τετράδιο λαθών",
    training: "Σετ ασκήσεων", dmv: ["Ασφάλεια και έκτακτες ανάγκες", "Νόμοι της πολιτείας", "100 ερωτήσεις"],
    fireworks: "Δες τα πυροτεχνήματα", visit: "Άνοιξε το Tigertest", regards: "Καλή επιτυχία!", thanks: "Ευχαριστώ που χρησιμοποιείς το Tigertest!",
  },
};

import type { Language } from "@/i18n";
import { emailText, inboxLabel, SERVICE_INBOX } from "@/lib/email-inbox";
import { cta, emailShell, p } from "@/lib/email-templates";
import { SITE_URL } from "@/lib/siteUrl";

function school(invite: string, signup: string, join: string, create: string, complete: string, practice: string, teach: string) {
  return { invite, signup, join, create, complete, practice, teach };
}

const copy: Record<Language, ReturnType<typeof school>> = {
  en: school("Your instructor invited you to Tigertest", "Create a Tigertest account with the email address that received this invitation.", "Work through the 8 DMV practice sections at your own pace. Ask your instructor how to join the correct class.", "Open Tigertest signup", "A student completed all 8 practice sections!", "Practice progress does not guarantee a pass on the official DMV exam.", "Open teaching tools"),
  es: school("Tu instructor te invita a Tigertest", "Crea tu cuenta de Tigertest con la dirección que recibió esta invitación.", "Practica las 8 secciones del DMV a tu ritmo. Pregunta a tu instructor cómo unirte a tu clase.", "Crear una cuenta", "Se han completado las 8 secciones de práctica", "Completar las prácticas no garantiza aprobar el examen oficial del DMV.", "Abrir herramientas docentes"),
  vi: school("Giáo viên mời bạn tham gia Tigertest", "Tạo tài khoản Tigertest bằng địa chỉ email nhận lời mời này.", "Luyện 8 phần thi DMV theo tốc độ của bạn. Hãy hỏi giáo viên cách tham gia đúng lớp.", "Tạo tài khoản", "Học viên đã hoàn thành cả 8 phần luyện tập", "Hoàn thành phần luyện tập không đảm bảo bạn sẽ đỗ kỳ thi DMV chính thức.", "Mở công cụ giảng dạy"),
  ko: school("선생님이 Tigertest에 초대했습니다", "이 초대를 받은 이메일 주소로 Tigertest 계정을 만드세요.", "DMV 연습 8개 영역을 자신의 속도에 맞춰 공부하세요. 수업 참여 방법은 선생님에게 문의하세요.", "계정 만들기", "학생이 연습 8개 영역을 모두 완료했습니다", "연습을 완료해도 공식 DMV 시험 합격이 보장되지는 않습니다.", "수업 도구 열기"),
  zh: school("老师邀请你加入 Tigertest", "请用收到邀请的邮箱注册 Tigertest 账号。", "按自己的节奏完成 DMV 的 8 个练习单元。请向老师询问如何加入相应的班级。", "注册账号", "学生已完成全部 8 个练习单元", "完成练习并不保证能通过 DMV 正式考试。", "打开教学工具"),
  de: school("Deine Lehrkraft lädt dich zu Tigertest ein", "Erstelle dein Tigertest-Konto mit der E-Mail-Adresse, an die diese Einladung ging.", "Übe die 8 DMV-Abschnitte in deinem Tempo. Frag deine Lehrkraft, wie du deiner Klasse beitrittst.", "Konto erstellen", "Alle 8 Übungsabschnitte sind abgeschlossen", "Der Abschluss der Übungen garantiert kein Bestehen der offiziellen DMV-Prüfung.", "Unterrichtswerkzeuge öffnen"),
  fr: school("Votre enseignant vous invite sur Tigertest", "Créez votre compte Tigertest avec l’adresse qui a reçu cette invitation.", "Travaillez les 8 sections du DMV à votre rythme. Demandez à votre enseignant comment rejoindre votre classe.", "Créer un compte", "Les 8 sections d’entraînement sont terminées", "Terminer les exercices ne garantit pas la réussite à l’examen officiel du DMV.", "Ouvrir les outils pédagogiques"),
  it: school("Il tuo insegnante ti invita su Tigertest", "Crea un account Tigertest con l'indirizzo email a cui è arrivato l'invito.", "Esercitati nelle 8 sezioni del DMV al tuo ritmo. Chiedi al tuo insegnante come entrare nella classe giusta.", "Crea un account", "Tutte le 8 sezioni di pratica sono complete", "Completare le esercitazioni non garantisce il superamento dell'esame ufficiale del DMV.", "Apri gli strumenti didattici"),
  pl: school("Zaproszenie od nauczyciela do Tigertest", "Utwórz konto Tigertest, używając adresu e-mail, na który przyszło zaproszenie.", "Ćwicz 8 części DMV we własnym tempie. Zapytaj nauczyciela, jak dołączyć do klasy.", "Utwórz konto", "Ukończono wszystkie 8 części ćwiczeń", "Ukończenie ćwiczeń nie gwarantuje zdania oficjalnego egzaminu DMV.", "Otwórz narzędzia nauczyciela"),
  nl: school("Je docent nodigt je uit voor Tigertest", "Maak een Tigertest-account met het e-mailadres waarop je deze uitnodiging hebt ontvangen.", "Oefen de 8 DMV-onderdelen in je eigen tempo. Vraag je docent hoe je lid wordt van de juiste klas.", "Account maken", "Alle 8 oefenonderdelen zijn afgerond", "Het afronden van de oefeningen biedt geen garantie dat je slaagt voor het officiële DMV-examen.", "Lesmateriaal openen"),
  pt: school("O seu professor convida-o para o Tigertest", "Crie a sua conta do Tigertest com o endereço que recebeu o convite.", "Pratique as 8 secções do DMV ao seu ritmo. Pergunte ao professor como entrar na turma certa.", "Criar conta", "As 8 secções de prática foram concluídas", "Concluir os exercícios não garante a aprovação no exame oficial do DMV.", "Abrir ferramentas de ensino"),
  sv: school("Din lärare bjuder in dig till Tigertest", "Skapa ditt Tigertest-konto med den e-postadress som fick inbjudan.", "Öva på de 8 DMV-delarna i din egen takt. Fråga din lärare hur du går med i rätt klass.", "Skapa konto", "Alla 8 övningsdelarna är klara", "Genomförda övningar garanterar inte godkänt på det officiella DMV-provet.", "Öppna lärarverktygen"),
  da: school("Din lærer inviterer dig til Tigertest", "Opret en Tigertest-konto med den mailadresse, der modtog invitationen.", "Øv dig på de 8 DMV-dele i dit eget tempo. Spørg din lærer, hvordan du kommer med i den rigtige klasse.", "Opret konto", "Alle 8 øvelsesdele er gennemført", "Gennemførte øvelser er ingen garanti for at bestå den officielle DMV-prøve.", "Åbn undervisningsværktøjer"),
  ja: school("先生から Tigertest への招待が届きました", "この招待を受け取ったメールアドレスで Tigertest アカウントを作成してください。", "自分のペースで DMV の全8セクションを練習できます。クラスへの参加方法は先生にお尋ねください。", "アカウントを作成", "生徒が全8セクションの練習を完了しました", "練習の完了は DMV 本試験の合格を保証するものではありません。", "指導ツールを開く"),
  nb: school("Læreren din inviterer deg til Tigertest", "Opprett en Tigertest-konto med e-postadressen som mottok invitasjonen.", "Øv på de 8 DMV-delene i ditt eget tempo. Spør læreren hvordan du blir med i riktig klasse.", "Opprett konto", "Alle 8 øvingsdelene er fullført", "Fullførte øvelser er ingen garanti for å bestå den offisielle DMV-prøven.", "Åpne lærerverktøyene"),
  fi: school("Opettajasi kutsuu sinut Tigertestiin", "Luo Tigertest-tili sillä sähköpostiosoitteella, johon sait kutsun.", "Harjoittele DMV-kokeen 8 osiota omaan tahtiisi. Kysy opettajalta, miten liityt oikeaan ryhmään.", "Luo tili", "Kaikki 8 harjoitusosiota on suoritettu", "Harjoitusten suorittaminen ei takaa virallisen DMV-kokeen läpäisyä.", "Avaa opettajan työkalut"),
  hu: school("A tanárod meghívott a Tigertestre", "Azzal az e-mail-címmel regisztrálj a Tigertesten, amelyre ezt a meghívót kaptad.", "A DMV 8 gyakorló részén a saját tempódban haladhatsz végig. Kérdezd meg a tanárodat, hogyan csatlakozhatsz az osztályhoz.", "Fiók létrehozása", "A tanuló mind a 8 gyakorló részt teljesítette", "A gyakorlás befejezése nem garantálja a hivatalos DMV-vizsga sikerét.", "Oktatási eszközök megnyitása"),
  ro: school("Profesorul te invită pe Tigertest", "Creează un cont Tigertest cu adresa la care ai primit invitația.", "Parcurge cele 8 secțiuni DMV în ritmul tău. Întreabă profesorul cum să intri în clasa potrivită.", "Creează un cont", "Elevul a terminat toate cele 8 secțiuni de pregătire", "Finalizarea exercițiilor nu garantează promovarea examenului oficial DMV.", "Deschide instrumentele didactice"),
  el: school("Ο εκπαιδευτής σου σε προσκαλεί στο Tigertest", "Δημιούργησε λογαριασμό στο Tigertest με τη διεύθυνση email που έλαβε αυτή την πρόσκληση.", "Κάνε τις 8 ενότητες εξάσκησης DMV με τον ρυθμό σου. Ρώτησε τον εκπαιδευτή πώς θα μπεις στη σωστή τάξη.", "Δημιουργία λογαριασμού", "Ολοκληρώθηκαν και οι 8 ενότητες εξάσκησης", "Η ολοκλήρωση της εξάσκησης δεν εγγυάται επιτυχία στην επίσημη εξέταση DMV.", "Άνοιγμα εργαλείων διδασκαλίας"),
};

function label(name: string, action: string) {
  const clean = inboxLabel(name, "", 45);
  return clean ? `${clean} · ${action}` : action;
}

export function schoolInviteEmail(schoolName: string, lang: Language) {
  const c = copy[lang];
  const { subject, preheader } = lang === "en" ? SERVICE_INBOX.schoolInvite(schoolName)
    : { subject: label(schoolName, c.invite), preheader: c.signup };
  return { subject, html: emailShell({
    lang, title: subject, preheader, heading: c.invite, eyebrow: "Tigertest", unsubscribe: false,
    body: [
      schoolName && p(emailText(schoolName)), p(c.join), p(c.practice), p(c.signup),
      cta(`${SITE_URL}/signup?utm_source=school-invite&utm_medium=email&utm_campaign=school-invite`, c.create),
      p("John @ Tigertest.io"),
    ].join("\n"),
  }) };
}

export function schoolProgressEmail(studentName: string, email: string, schoolName: string, lang: Language) {
  const c = copy[lang];
  const { subject, preheader } = lang === "en" ? SERVICE_INBOX.schoolProgress(studentName)
    : { subject: label(studentName, c.complete), preheader: c.practice };
  return { subject, html: emailShell({
    lang, title: subject, preheader, heading: c.complete, eyebrow: "Tigertest", unsubscribe: false,
    body: [
      p([schoolName, studentName, email].filter(Boolean).map(emailText).join("<br>")),
      p("8 / 8 ✓"), p(c.practice), cta(`${SITE_URL}/teach`, c.teach), p("John @ Tigertest.io"),
    ].join("\n"),
  }) };
}

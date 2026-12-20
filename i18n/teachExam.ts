import type { Language } from "@/i18n";
import { practiceLabel } from "@/lib/practiceLabel";

// Only the shell of an instructor exam page follows the interface language.
// Catalog names, published exam facts, topics and sample questions keep their own text.
export interface TeachExam {
  id: string;
  href: string;
  name: string;
  label: string;
  questions: number;
  topics: string[];
  facts?: { answer: string; basedOn: string };
  sampleCount: number;
}

interface ExamTerms {
  label: string;
  name: string;
  practice: string;
  total: string;
  count: string;
  topics: string;
  basedOn?: string;
}

interface ExamCopy {
  badge: string;
  title: string;
  intro: string;
  create: string;
  preview: string;
  how: string;
  step: (n: number) => string;
  steps: { title: string; body: string }[];
  what: string;
  study: string;
  samples: string;
  explain: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  about: string;
}

// The same English questions and answers are used for static markup and FAQPage.
export function teachExamCopy(language: Language, exam: TeachExam): ExamCopy {
  const { name, label, topics, questions, sampleCount, facts } = exam;
  const more = language === "en" ? " and the rest" : "…";
  const someTopics = topics.length > 3 ? topics.slice(0, 3).join(", ") + more : topics.join(", ");
  return copy[language]({
    label,
    name,
    practice: practiceLabel(name),
    total: questions.toLocaleString(language),
    count: sampleCount.toLocaleString(language),
    topics: someTopics ? ` (${someTopics})` : "",
    basedOn: facts?.basedOn,
  });
}

const copy: Record<Language, (terms: ExamTerms) => ExamCopy> = {
  en: ({ label, name, practice, total, count, topics, basedOn }) => ({
    badge: "For instructors",
    title: `Free ${label} Practice for Your Class`,
    intro: `${total} ${practice} practice questions with explanations, set as class practice in a minute. You see every student's progress and what the class keeps missing.`,
    create: `Create a free ${name} class`,
    preview: `See the ${practice} practice test first`,
    how: "How a class works",
    step: (n) => `Step ${n}`,
    steps: [
      { title: "Make the class", body: `Sign in, pick ${name} and name the class. It takes under a minute.` },
      { title: "Post one link", body: "Put the class link in your LMS, a slide or a group chat. Students join with just the name you know them by." },
      { title: "See what to reteach", body: "Open the class page for scores, who practiced, and the topics and questions the class misses most." },
    ],
    what: "What your students practice",
    study: `Tigertest's practice follows ${basedOn ?? "the exam's published outline"}. Students train in short sets where missed questions come back until they are mastered, then take full practice tests.`,
    samples: `Sample ${name} questions your class will practice`,
    explain: `${count} of the ${total} questions, one from each of ${count} topics, with the answer explained. Your class report shows how many students missed each question and which wrong answer they picked.`,
    faqTitle: "Questions teachers ask",
    faqs: [
      { q: `Is the ${name} class free?`, a: `Yes. Classes are free for teachers. A student in your ${name} class also gets that test's full stats and every step of it at no charge.` },
      { q: `Do my ${name} students need accounts?`, a: `No. A student opens your class link, types the name you know them by and starts the ${practice} practice right away. An account is optional and keeps their progress across devices.` },
      { q: "What do I see as the teacher?", a: `Who practiced and when, each student's ${name} practice test scores, the topics the class is weakest on${topics}, and every question the class answered with how many missed it and which wrong answer they picked.` },
      { q: "Can I use my own questions too?", a: `Yes. You can turn your own class notes, worksheets or old quizzes into a Tigertest quiz and limit it to one class, so only your students can play it alongside the ${name} practice.` },
    ],
    about: "How classes work on Tigertest",
  }),
  es: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Para docentes",
    title: `Práctica gratuita de ${label} para tu clase`,
    intro: `Asigna en un minuto ${total} preguntas de ${name} con explicaciones. Sigue el progreso de cada estudiante y detecta los errores más frecuentes.`,
    create: `Crear una clase gratuita de ${name}`,
    preview: `Ver primero el examen de práctica de ${name}`,
    how: "Cómo funciona una clase",
    step: (n) => `Paso ${n}`,
    steps: [
      { title: "Crea la clase", body: `Inicia sesión, elige ${name} y ponle un nombre a la clase. Tardarás menos de un minuto.` },
      { title: "Comparte un enlace", body: "Pon el enlace en la plataforma educativa, una diapositiva o un chat. Los estudiantes solo tienen que indicar el nombre por el que los conoces." },
      { title: "Decide qué repasar", body: "En la página de la clase verás quién ha practicado, sus resultados y los temas y preguntas con más errores." },
    ],
    what: "Qué practican tus estudiantes",
    study: `Los estudiantes hacen series cortas y repiten las preguntas que fallan hasta dominarlas. Después hacen exámenes completos. El contenido se basa en ${basedOn ?? "el temario oficial del examen"}.`,
    samples: `Ejemplos de preguntas de ${name} para tu clase`,
    explain: `Aquí tienes ${count} de las ${total} preguntas, una por tema, con la respuesta explicada. El informe muestra cuántos estudiantes fallaron cada pregunta y qué opción eligieron.`,
    faqTitle: "Preguntas frecuentes de los docentes",
    faqs: [
      { q: `¿Es gratis la clase de ${name}?`, a: `Sí. Los docentes pueden crear clases gratis y los estudiantes de ${name} tienen acceso gratuito a todas las etapas y estadísticas de ese examen.` },
      { q: `¿Necesitan una cuenta mis estudiantes de ${name}?`, a: "No. Abren el enlace, escriben su nombre y empiezan a practicar. Si quieren conservar el progreso en varios dispositivos, pueden crear una cuenta." },
      { q: "¿Qué puedo ver como docente?", a: `Quién ha practicado y cuándo, las notas de cada estudiante en ${name}, los temas más difíciles${topics} y, en cada pregunta, cuántos han fallado y qué respuestas han elegido.` },
      { q: "¿Puedo usar mis propias preguntas?", a: `Sí. Convierte apuntes, fichas o exámenes anteriores en un cuestionario de Tigertest y compártelo solo con tu clase para complementar la práctica de ${name}.` },
    ],
    about: "Cómo funcionan las clases en Tigertest",
  }),
  vi: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Dành cho giáo viên",
    title: `Luyện thi ${label} miễn phí cho cả lớp`,
    intro: `Chỉ trong một phút, bạn có thể giao ${total} câu hỏi ${name} kèm lời giải. Theo dõi tiến độ của từng học viên và những lỗi cả lớp hay mắc.`,
    create: `Tạo lớp ${name} miễn phí`,
    preview: `Xem trước đề thi thử ${name}`,
    how: "Lớp học hoạt động như thế nào?",
    step: (n) => `Bước ${n}`,
    steps: [
      { title: "Tạo lớp", body: `Đăng nhập, chọn ${name} rồi đặt tên lớp. Chưa đến một phút là xong.` },
      { title: "Chia sẻ một đường dẫn", body: "Đăng đường dẫn lên hệ thống học tập, trang trình chiếu hoặc nhóm trò chuyện. Học viên chỉ cần nhập tên mà bạn quen gọi." },
      { title: "Chọn nội dung cần ôn lại", body: "Mở trang lớp để xem ai đã luyện tập, điểm số và những chủ đề, câu hỏi mà cả lớp hay làm sai." },
    ],
    what: "Học viên luyện tập những gì?",
    study: `Học viên luyện theo từng bộ câu hỏi ngắn, làm lại câu sai đến khi thành thạo rồi làm đề thi thử đầy đủ. Nội dung dựa trên ${basedOn ?? "đề cương thi đã công bố"}.`,
    samples: `Câu hỏi ${name} mẫu cho lớp`,
    explain: `Dưới đây là ${count} trong số ${total} câu hỏi thuộc các chủ đề khác nhau, kèm lời giải. Báo cáo lớp cho biết có bao nhiêu học viên làm sai từng câu và đã chọn đáp án nào.`,
    faqTitle: "Câu hỏi thường gặp của giáo viên",
    faqs: [
      { q: `Lớp ${name} có miễn phí không?`, a: `Có. Giáo viên tạo lớp miễn phí. Học viên lớp ${name} cũng được xem đầy đủ số liệu thống kê và học mọi phần của bài thi này miễn phí.` },
      { q: `Học viên lớp ${name} có cần tài khoản không?`, a: "Không. Học viên mở đường dẫn, nhập tên rồi luyện tập ngay. Nếu muốn đồng bộ tiến độ giữa các thiết bị, học viên có thể tạo tài khoản." },
      { q: "Giáo viên có thể xem những gì?", a: `Bạn biết ai đã luyện tập, vào lúc nào, điểm thi thử ${name} của từng người, chủ đề cả lớp còn yếu${topics} và số học viên làm sai từng câu cùng đáp án họ đã chọn.` },
      { q: "Tôi có thể dùng câu hỏi riêng không?", a: `Có. Bạn có thể chuyển ghi chú, phiếu bài tập hoặc đề cũ thành bài trắc nghiệm trên Tigertest và chỉ chia sẻ với lớp mình để bổ sung cho phần luyện thi ${name}.` },
    ],
    about: "Cách sử dụng lớp học trên Tigertest",
  }),
  ko: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "교사용",
    title: `우리 반을 위한 무료 ${label} 연습`,
    intro: `1분이면 해설이 있는 ${name} 연습 문제 ${total}개를 과제로 낼 수 있습니다. 학생별 진도와 반에서 자주 틀리는 문제를 확인하세요.`,
    create: `${name} 무료 수업 만들기`,
    preview: `${name} 모의고사 먼저 보기`,
    how: "수업 진행 방법",
    step: (n) => `${n}단계`,
    steps: [
      { title: "수업 만들기", body: `로그인하고 ${name} 항목을 선택한 다음 수업 이름을 입력하세요. 1분도 걸리지 않습니다.` },
      { title: "링크 공유하기", body: "학습 관리 시스템, 슬라이드 또는 단체 채팅방에 링크를 올리세요. 학생은 선생님이 알아볼 수 있는 이름만 입력하면 됩니다." },
      { title: "복습할 내용 찾기", body: "수업 페이지에서 누가 연습했는지, 점수는 몇 점인지, 자주 틀리는 주제와 문제는 무엇인지 확인하세요." },
    ],
    what: "학생들이 연습하는 내용",
    study: `학생들은 짧은 문제 세트를 풀고 틀린 문제를 익힐 때까지 반복한 다음 모의고사를 봅니다. 출제 기준은 다음과 같습니다. ${basedOn ?? "공개된 시험 출제 범위"}`,
    samples: `우리 반의 ${name} 연습 문제 예시`,
    explain: `전체 ${total}문제 중 주제별로 한 문제씩 총 ${count}문제와 해설을 소개합니다. 수업 보고서에서 문제별 오답 인원과 선택한 오답을 확인할 수 있습니다.`,
    faqTitle: "교사가 자주 묻는 질문",
    faqs: [
      { q: `${name} 수업은 무료인가요?`, a: `네. 교사는 무료로 수업을 만들 수 있으며 ${name} 수업을 듣는 학생도 해당 시험의 모든 단계와 통계를 무료로 이용합니다.` },
      { q: `${name} 수업에 참여하려면 학생 계정이 필요한가요?`, a: "아니요. 학생은 링크를 열고 이름만 입력하면 바로 연습할 수 있습니다. 계정을 만들면 여러 기기에서 진도를 이어갈 수 있습니다." },
      { q: "교사는 무엇을 볼 수 있나요?", a: `누가 언제 연습했는지, 학생별 ${name} 모의고사 점수, 반에서 어려워하는 주제${topics}, 각 문제를 틀린 학생 수와 그들이 선택한 오답을 확인할 수 있습니다.` },
      { q: "제가 만든 문제도 사용할 수 있나요?", a: `네. 수업 노트, 학습지, 이전 시험지로 Tigertest 퀴즈를 만들어 우리 반 학생에게만 공유하면 ${name} 연습과 함께 풀 수 있습니다.` },
    ],
    about: "Tigertest 수업 이용 방법",
  }),
  zh: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "教师专区",
    title: `全班免费练习 ${label}`,
    intro: `只需一分钟，即可为全班布置 ${total} 道附有解析的 ${name} 练习题。查看每位学生的进度和全班常犯的错误。`,
    create: `免费创建 ${name} 班级`,
    preview: `先看看 ${name} 模拟考试`,
    how: "如何使用班级",
    step: (n) => `第 ${n} 步`,
    steps: [
      { title: "创建班级", body: `登录后选择 ${name}，输入班级名称，不到一分钟就能完成。` },
      { title: "分享链接", body: "将班级链接发布到教学平台、幻灯片或群聊中。学生只需输入你能认出的名字即可加入。" },
      { title: "确定复习重点", body: "打开班级页面，查看哪些学生做了练习、各自的成绩以及全班最容易出错的知识点和题目。" },
    ],
    what: "学生练习哪些内容？",
    study: `学生先分组练习，每组题量较少，错题反复出现直至掌握，然后参加完整的模拟考试。出题依据为${basedOn ?? "已公布的考试大纲"}。`,
    samples: `班级练习样题（${name}）`,
    explain: `从 ${total} 道题中选出 ${count} 道，每个知识点一道，均附有答案解析。班级报告会显示每道题有多少学生答错以及他们选择了哪些错误选项。`,
    faqTitle: "教师常见问题",
    faqs: [
      { q: `${name} 班级免费吗？`, a: `是的。教师可以免费建班，${name} 班级的学生也可以免费使用这项考试的所有练习环节和完整统计功能。` },
      { q: `${name} 班级的学生需要注册账号吗？`, a: "不需要。学生打开链接，输入姓名即可开始练习。注册账号后，还可以在不同设备上同步进度。" },
      { q: "教师可以看到哪些信息？", a: `你可以查看谁在什么时候做了练习、每位学生的 ${name} 模拟考试成绩、全班薄弱的知识点${topics}，以及每道题的答错人数和他们选择的错误答案。` },
      { q: "我可以用自己的题目吗？", a: `可以。你可以把课堂笔记、练习单或以前的试卷制成 Tigertest 测验，仅分享给自己班的学生，作为 ${name} 练习的补充。` },
    ],
    about: "了解 Tigertest 班级功能",
  }),
  de: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Für Lehrkräfte",
    title: `Kostenlos für ${label} üben mit deiner Klasse`,
    intro: `In einer Minute weist du deiner Klasse ${total} Übungsfragen mit Erklärungen zu (${name}). Du siehst die Fortschritte aller und die häufigsten Fehler.`,
    create: `Kostenlos einen Kurs für ${name} erstellen`,
    preview: `Zuerst den Übungstest für ${name} ansehen`,
    how: "So funktioniert ein Kurs",
    step: (n) => `Schritt ${n}`,
    steps: [
      { title: "Kurs erstellen", body: `Melde dich an, wähle ${name} aus und gib dem Kurs einen Namen. Das dauert weniger als eine Minute.` },
      { title: "Link teilen", body: "Teile den Link auf der Lernplattform, auf einer Folie oder im Gruppenchat. Zum Beitritt genügt der Name, unter dem du die Person kennst." },
      { title: "Stoff zum Wiederholen finden", body: "Auf der Kursseite siehst du, wer geübt hat, die Ergebnisse und die Themen und Fragen mit den meisten Fehlern." },
    ],
    what: "Was deine Klasse übt",
    study: `Die Klasse übt in kurzen Einheiten. Falsch beantwortete Fragen kehren zurück, bis sie sitzen. Dann folgen ganze Übungstests. Grundlage ist ${basedOn ?? "der veröffentlichte Prüfungsplan"}.`,
    samples: `Beispielfragen für deinen Kurs (${name})`,
    explain: `Hier sind ${count} von ${total} Fragen aus unterschiedlichen Themen mit Erklärungen. Der Kursbericht zeigt pro Frage, wie viele sie falsch beantwortet und welche Antworten sie gewählt haben.`,
    faqTitle: "Häufige Fragen von Lehrkräften",
    faqs: [
      { q: `Ist der Kurs für ${name} kostenlos?`, a: `Ja. Lehrkräfte erstellen Kurse kostenlos. Im Kurs für ${name} sind für alle Teilnehmenden sämtliche Übungsschritte und Statistiken zu dieser Prüfung kostenlos.` },
      { q: `Braucht die Klasse für ${name} eigene Konten?`, a: "Nein. Deine Schülerinnen und Schüler öffnen den Link, geben ihren Namen ein und üben sofort. Mit einem optionalen Konto bleibt der Fortschritt auf mehreren Geräten erhalten." },
      { q: "Was sehe ich als Lehrkraft?", a: `Du siehst, wer wann geübt hat, die einzelnen Testergebnisse für ${name}, die schwierigsten Themen${topics} und zu jeder Frage die Zahl der Fehler und die gewählten falschen Antworten.` },
      { q: "Kann ich eigene Fragen verwenden?", a: `Ja. Erstelle aus Notizen, Arbeitsblättern oder alten Tests ein Tigertest-Quiz. Du kannst es als Ergänzung zu ${name} nur für deinen Kurs freigeben.` },
    ],
    about: "So funktionieren Kurse auf Tigertest",
  }),
  fr: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Pour les enseignants",
    title: `Exercices gratuits pour votre classe (${label})`,
    intro: `En une minute, proposez à votre classe ${total} questions avec explications pour préparer ${name}. Suivez les progrès de chacun et repérez les erreurs fréquentes.`,
    create: `Créer une classe gratuite pour ${name}`,
    preview: `Voir d'abord le test d'entraînement (${name})`,
    how: "Comment fonctionne une classe ?",
    step: (n) => `Étape ${n}`,
    steps: [
      { title: "Créez la classe", body: `Connectez-vous, sélectionnez ${name} et donnez un nom à la classe. Cela prend moins d'une minute.` },
      { title: "Partagez un lien", body: "Publiez le lien sur votre plateforme pédagogique, une diapositive ou un groupe de discussion. Les élèves indiquent simplement le nom sous lequel vous les connaissez." },
      { title: "Choisissez les points à revoir", body: "Sur la page de la classe, voyez qui s'est entraîné, les résultats et les thèmes et questions qui posent le plus de difficultés." },
    ],
    what: "Les exercices proposés aux élèves",
    study: `Les élèves travaillent par petites séries et retrouvent les questions manquées jusqu'à les maîtriser. Ils passent ensuite des tests complets. Les exercices suivent ${basedOn ?? "le programme publié de l'examen"}.`,
    samples: `Exemples de questions pour votre classe (${name})`,
    explain: `Voici ${count} questions sur ${total}, chacune sur un thème différent, avec les réponses expliquées. Le rapport indique pour chaque question le nombre d'élèves qui se sont trompés et les réponses choisies.`,
    faqTitle: "Questions fréquentes des enseignants",
    faqs: [
      { q: `La classe pour ${name} est-elle gratuite ?`, a: `Oui. La création est gratuite pour les enseignants. Les élèves de la classe ${name} ont aussi accès sans frais aux statistiques complètes et à toutes les étapes de cet examen.` },
      { q: `Mes élèves ont-ils besoin d'un compte pour ${name} ?`, a: "Non. Ils ouvrent votre lien, saisissent leur nom et commencent aussitôt. Un compte facultatif leur permet de conserver leur progression sur plusieurs appareils." },
      { q: "Que puis-je voir en tant qu'enseignant ?", a: `Vous voyez qui s'est entraîné et quand, les notes de chacun aux tests de ${name}, les thèmes les moins maîtrisés${topics} et, pour chaque question, le nombre d'erreurs et les mauvaises réponses choisies.` },
      { q: "Puis-je utiliser mes propres questions ?", a: `Oui. Transformez vos notes, fiches ou anciens tests en quiz Tigertest et réservez-le à votre classe en complément des exercices de ${name}.` },
    ],
    about: "Le fonctionnement des classes sur Tigertest",
  }),
  it: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Per gli insegnanti",
    title: `Esercitazioni gratuite per la tua classe (${label})`,
    intro: `In un minuto puoi assegnare ${total} domande su ${name} con spiegazioni. Segui i progressi di ciascuno e individua gli errori più frequenti della classe.`,
    create: `Crea una classe gratuita per ${name}`,
    preview: `Guarda prima la simulazione per ${name}`,
    how: "Come funziona una classe",
    step: (n) => `Passaggio ${n}`,
    steps: [
      { title: "Crea la classe", body: `Accedi, scegli ${name} e dai un nome alla classe. Ci vuole meno di un minuto.` },
      { title: "Condividi un link", body: "Inserisci il link nella piattaforma didattica, in una diapositiva o in una chat di gruppo. Gli studenti entrano indicando solo il nome con cui li conosci." },
      { title: "Scegli cosa ripassare", body: "Nella pagina della classe trovi chi si è esercitato, i punteggi, gli argomenti e le domande con più errori." },
    ],
    what: "Su cosa si esercitano gli studenti",
    study: `Gli studenti lavorano in brevi serie. Le domande sbagliate tornano finché non le padroneggiano, poi si passa alle simulazioni complete. Le esercitazioni seguono ${basedOn ?? "il programma pubblicato dell'esame"}.`,
    samples: `Esempi di domande per la tua classe (${name})`,
    explain: `Ecco ${count} domande su ${total}, una per argomento, con le risposte spiegate. Il resoconto mostra per ogni domanda quanti studenti hanno sbagliato e quali risposte hanno scelto.`,
    faqTitle: "Domande frequenti degli insegnanti",
    faqs: [
      { q: `La classe per ${name} è gratuita?`, a: `Sì. Gli insegnanti creano le classi gratuitamente. Gli studenti della classe ${name} accedono gratis a tutte le statistiche e alle fasi di preparazione di questo esame.` },
      { q: `I miei studenti di ${name} devono avere un account?`, a: "No. Aprono il link, inseriscono il nome e iniziano subito. Con un account facoltativo possono conservare i progressi su più dispositivi." },
      { q: "Cosa vedo come insegnante?", a: `Vedi chi si è esercitato e quando, i risultati di ogni studente nelle simulazioni di ${name}, gli argomenti più difficili${topics} e per ogni domanda il numero di errori e le risposte sbagliate scelte.` },
      { q: "Posso usare anche domande mie?", a: `Sì. Trasforma appunti, schede o vecchie verifiche in un quiz su Tigertest e riservalo alla tua classe per integrare le esercitazioni di ${name}.` },
    ],
    about: "Come funzionano le classi su Tigertest",
  }),
  pl: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Dla nauczycieli",
    title: `Bezpłatne ćwiczenia dla całej klasy (${label})`,
    intro: `W minutę zadasz klasie zestaw ${total} pytań z wyjaśnieniami do egzaminu ${name}. Śledź postępy każdej osoby i najczęstsze błędy.`,
    create: `Utwórz bezpłatną klasę do egzaminu ${name}`,
    preview: `Zobacz najpierw test próbny (${name})`,
    how: "Jak działa klasa",
    step: (n) => `Krok ${n}`,
    steps: [
      { title: "Utwórz klasę", body: `Zaloguj się, wybierz ${name} i nadaj klasie nazwę. Zajmie to mniej niż minutę.` },
      { title: "Udostępnij link", body: "Wklej link na platformie edukacyjnej, slajdzie lub czacie grupowym. Uczniowie podają tylko imię, po którym ich rozpoznasz." },
      { title: "Wybierz materiał do powtórki", body: "Na stronie klasy sprawdzisz, kto ćwiczył, jakie uzyskał wyniki i które tematy oraz pytania sprawiają najwięcej trudności." },
    ],
    what: "Co ćwiczą uczniowie",
    study: `Uczniowie rozwiązują krótkie zestawy. Pytania, w których popełnili błędy, wracają aż do opanowania materiału. Potem przychodzi czas na pełne testy próbne. Podstawa ćwiczeń to ${basedOn ?? "opublikowany zakres egzaminu"}.`,
    samples: `Przykładowe pytania dla klasy (${name})`,
    explain: `Przykłady z różnych tematów wraz z wyjaśnieniami (${count} z ${total}). Raport klasy pokazuje, ile osób pomyliło się przy każdym pytaniu i jakie błędne odpowiedzi wybrały.`,
    faqTitle: "Częste pytania nauczycieli",
    faqs: [
      { q: `Czy klasa do egzaminu ${name} jest bezpłatna?`, a: `Tak. Nauczyciele tworzą klasy bezpłatnie. Uczniowie w klasie ${name} mają darmowy dostęp do wszystkich statystyk i etapów przygotowania do tego egzaminu.` },
      { q: `Czy uczniowie z klasy ${name} muszą mieć konta?`, a: "Nie. Otwierają link, wpisują imię i od razu ćwiczą. Opcjonalne konto umożliwia zachowanie postępów na różnych urządzeniach." },
      { q: "Co widzę jako nauczyciel?", a: `Widzisz, kto i kiedy ćwiczył, wyniki każdego ucznia w testach próbnych ${name}, najtrudniejsze tematy${topics} oraz liczbę pomyłek i wybrane błędne odpowiedzi przy każdym pytaniu.` },
      { q: "Czy mogę też użyć własnych pytań?", a: `Tak. Z notatek, kart pracy lub starych sprawdzianów utwórz quiz na Tigertest. Udostępnij go tylko swojej klasie jako uzupełnienie ćwiczeń do egzaminu ${name}.` },
    ],
    about: "Jak działają klasy na Tigertest",
  }),
  nl: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Voor docenten",
    title: `Gratis oefenen voor ${label} met je klas`,
    intro: `Geef je klas in een minuut ${total} oefenvragen met uitleg voor ${name}. Volg de voortgang van elke leerling en zie welke fouten vaak terugkomen.`,
    create: `Maak een gratis klas voor ${name}`,
    preview: `Bekijk eerst de oefentoets voor ${name}`,
    how: "Zo werkt een klas",
    step: (n) => `Stap ${n}`,
    steps: [
      { title: "Maak de klas", body: `Log in, kies ${name} en geef de klas een naam. Dat kost minder dan een minuut.` },
      { title: "Deel één link", body: "Zet de link in je leeromgeving, op een dia of in een groepschat. Leerlingen vullen alleen de naam in die jij van ze kent." },
      { title: "Bepaal wat je opnieuw uitlegt", body: "Op de klaspagina zie je wie heeft geoefend, de scores en de onderwerpen en vragen waar de klas de meeste fouten maakt." },
    ],
    what: "Wat je leerlingen oefenen",
    study: `Leerlingen oefenen in korte reeksen. Vragen die ze fout hadden, komen terug tot ze die beheersen. Daarna maken ze volledige oefentoetsen. De oefeningen volgen ${basedOn ?? "het gepubliceerde examenprogramma"}.`,
    samples: `Voorbeeldvragen voor je klas (${name})`,
    explain: `Hier zie je ${count} van de ${total} vragen met uitleg, elk uit een ander onderwerp. Het klasrapport toont per vraag hoeveel leerlingen een fout maakten en welk antwoord ze kozen.`,
    faqTitle: "Veelgestelde vragen van docenten",
    faqs: [
      { q: `Is de klas voor ${name} gratis?`, a: `Ja. Docenten maken gratis klassen. Leerlingen in je klas voor ${name} krijgen alle statistieken en alle oefenstappen voor dat examen gratis.` },
      { q: `Hebben mijn leerlingen voor ${name} een account nodig?`, a: "Nee. Ze openen je link, vullen hun naam in en oefenen meteen. Met een optioneel account behouden ze hun voortgang op meerdere apparaten." },
      { q: "Wat zie ik als docent?", a: `Je ziet wie wanneer heeft geoefend, de scores per leerling voor ${name}, de lastigste onderwerpen${topics} en per vraag het aantal fouten en de gekozen foute antwoorden.` },
      { q: "Kan ik ook eigen vragen gebruiken?", a: `Ja. Maak in Tigertest een quiz van je lesnotities, werkbladen of oude toetsen en deel die alleen met je klas als aanvulling op de oefeningen voor ${name}.` },
    ],
    about: "Zo werken klassen op Tigertest",
  }),
  pt: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Para professores",
    title: `Exercícios gratuitos para a sua turma (${label})`,
    intro: `Em um minuto pode atribuir à turma ${total} perguntas de ${name} com explicações. Acompanhe o progresso de cada aluno e identifique os erros mais frequentes.`,
    create: `Criar uma turma gratuita para ${name}`,
    preview: `Ver primeiro o teste de treino de ${name}`,
    how: "Como funciona uma turma",
    step: (n) => `Passo ${n}`,
    steps: [
      { title: "Crie a turma", body: `Inicie sessão, escolha ${name} e dê um nome à turma. Demora menos de um minuto.` },
      { title: "Partilhe uma ligação", body: "Coloque a ligação na plataforma de ensino, num diapositivo ou num grupo de conversa. Os alunos só têm de indicar o nome pelo qual os conhece." },
      { title: "Escolha o que rever", body: "Na página da turma pode ver quem praticou, as pontuações e os temas e perguntas com mais erros." },
    ],
    what: "O que os alunos praticam",
    study: `Os alunos fazem séries curtas e voltam a responder às perguntas que erraram até as dominarem. Depois fazem testes completos. Os exercícios seguem ${basedOn ?? "o programa publicado do exame"}.`,
    samples: `Exemplos de perguntas para a sua turma (${name})`,
    explain: `Veja ${count} das ${total} perguntas, cada uma de um tema diferente, com a respetiva explicação. O relatório da turma mostra quantos alunos erraram cada pergunta e que respostas escolheram.`,
    faqTitle: "Perguntas frequentes dos professores",
    faqs: [
      { q: `A turma de ${name} é gratuita?`, a: `Sim. Os professores criam turmas gratuitamente. Os alunos da turma de ${name} têm acesso gratuito às estatísticas completas e a todas as etapas desse exame.` },
      { q: `Os meus alunos de ${name} precisam de uma conta?`, a: "Não. Abrem a ligação, indicam o nome e começam a praticar. Uma conta é opcional e permite manter o progresso em vários dispositivos." },
      { q: "O que posso ver como professor?", a: `Quem praticou e quando, as pontuações de cada aluno nos testes de ${name}, os temas com mais dificuldades${topics} e, em cada pergunta, o número de erros e as respostas erradas escolhidas.` },
      { q: "Posso usar as minhas próprias perguntas?", a: `Sim. Transforme apontamentos, fichas ou testes antigos num questionário do Tigertest e partilhe-o apenas com a sua turma para complementar os exercícios de ${name}.` },
    ],
    about: "Como funcionam as turmas no Tigertest",
  }),
  sv: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "För lärare",
    title: `Öva gratis på ${label} med hela klassen`,
    intro: `Ge klassen ${total} övningsfrågor med förklaringar för ${name} på en minut. Följ varje elevs framsteg och se vilka fel som återkommer.`,
    create: `Skapa en gratis klass för ${name}`,
    preview: `Se övningsprovet för ${name} först`,
    how: "Så fungerar en klass",
    step: (n) => `Steg ${n}`,
    steps: [
      { title: "Skapa klassen", body: `Logga in, välj ${name} och ge klassen ett namn. Det tar mindre än en minut.` },
      { title: "Dela en länk", body: "Lägg länken på lärplattformen, i en presentation eller i en gruppchatt. Eleverna behöver bara ange ett namn du känner igen." },
      { title: "Välj vad ni ska repetera", body: "På klassidan ser du vilka som har övat, deras resultat och vilka ämnen och frågor klassen oftast svarar fel på." },
    ],
    what: "Det här övar eleverna på",
    study: `Eleverna övar i korta pass. Frågor de svarat fel på återkommer tills de sitter. Sedan gör de hela övningsprov. Övningarna följer ${basedOn ?? "den publicerade provplanen"}.`,
    samples: `Exempelfrågor för din klass (${name})`,
    explain: `Här är ${count} av ${total} frågor från olika ämnen med förklaringar. Klassrapporten visar hur många som svarade fel på varje fråga och vilket alternativ de valde.`,
    faqTitle: "Vanliga frågor från lärare",
    faqs: [
      { q: `Är klassen för ${name} gratis?`, a: `Ja. Lärare skapar klasser gratis. Alla elever i klassen för ${name} får också full statistik och alla övningssteg för det provet utan kostnad.` },
      { q: `Behöver mina elever konton för ${name}?`, a: "Nej. De öppnar länken, skriver sitt namn och börjar öva direkt. Med ett frivilligt konto kan de spara sina framsteg på flera enheter." },
      { q: "Vad ser jag som lärare?", a: `Du ser vem som övat och när, varje elevs resultat på övningsprov för ${name}, de svåraste ämnena${topics} och hur många som svarade fel på varje fråga och vilka svar de valde.` },
      { q: "Kan jag använda egna frågor?", a: `Ja. Gör ett quiz i Tigertest av lektionsanteckningar, arbetsblad eller gamla prov och dela det bara med din klass som extra övning inför ${name}.` },
    ],
    about: "Så fungerar klasser på Tigertest",
  }),
  da: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Til undervisere",
    title: `Gratis øvelser til din klasse i ${label}`,
    intro: `Giv klassen ${total} øvelsesspørgsmål med forklaringer til ${name} på et minut. Følg hver elevs fremskridt, og se de fejl, klassen ofte begår.`,
    create: `Opret en gratis klasse til ${name}`,
    preview: `Se først øveprøven til ${name}`,
    how: "Sådan fungerer en klasse",
    step: (n) => `Trin ${n}`,
    steps: [
      { title: "Opret klassen", body: `Log ind, vælg ${name}, og giv klassen et navn. Det tager under et minut.` },
      { title: "Del ét link", body: "Læg linket på læringsplatformen, i en præsentation eller i en gruppechat. Eleverne skal bare angive det navn, du kender dem under." },
      { title: "Vælg, hvad I skal gennemgå igen", body: "På klassesiden kan du se, hvem der har øvet sig, deres resultater og de emner og spørgsmål, klassen oftest svarer forkert på." },
    ],
    what: "Det øver eleverne sig på",
    study: `Eleverne øver sig i korte sæt. Spørgsmål, de svarer forkert på, vender tilbage, indtil de sidder fast. Derefter tager de hele øveprøver. Øvelserne følger ${basedOn ?? "den offentliggjorte prøvebeskrivelse"}.`,
    samples: `Eksempler på spørgsmål til din klasse (${name})`,
    explain: `Her er ${count} af de ${total} spørgsmål fra forskellige emner med forklaringer. Klasserapporten viser, hvor mange der svarede forkert på hvert spørgsmål, og hvad de valgte.`,
    faqTitle: "Spørgsmål fra undervisere",
    faqs: [
      { q: `Er klassen til ${name} gratis?`, a: `Ja. Undervisere opretter klasser gratis. Alle elever i din klasse til ${name} får også gratis adgang til al statistik og alle trin til den prøve.` },
      { q: `Skal mine elever have en konto til ${name}?`, a: "Nej. De åbner linket, skriver deres navn og går straks i gang. Med en valgfri konto gemmes deres fremskridt på tværs af enheder." },
      { q: "Hvad ser jeg som underviser?", a: `Du kan se, hvem der har øvet sig og hvornår, hver elevs resultater i ${name}, de sværeste emner${topics} og antallet af fejl og de valgte forkerte svar på hvert spørgsmål.` },
      { q: "Kan jeg bruge mine egne spørgsmål?", a: `Ja. Lav dine noter, opgaveark eller gamle prøver om til en quiz på Tigertest. Del den kun med din klasse som supplement til øvelserne i ${name}.` },
    ],
    about: "Sådan fungerer klasser på Tigertest",
  }),
  ja: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "先生向け",
    title: `クラス全員で無料の試験対策（${label}）`,
    intro: `わずか1分で、${name} の解説付き練習問題を ${total} 問、クラスに出題できます。一人ひとりの進み具合やクラス全体でよく間違える問題を確認しましょう。`,
    create: `${name} のクラスを無料で作成`,
    preview: `先に ${name} の模擬試験を見る`,
    how: "クラスの使い方",
    step: (n) => `ステップ ${n}`,
    steps: [
      { title: "クラスを作成する", body: `ログインして ${name} を選び、クラス名を入力します。1分もかかりません。` },
      { title: "リンクを共有する", body: "学習管理システムやスライド、グループチャットにリンクを貼ります。生徒は先生が分かる名前を入力するだけで参加できます。" },
      { title: "復習する内容を決める", body: "クラスのページで、誰が練習したか、得点、クラスで間違いの多い分野や問題を確認できます。" },
    ],
    what: "生徒の練習内容",
    study: `短い問題セットで練習し、間違えた問題は理解できるまで繰り返します。その後、本番形式の模擬試験に挑戦します。出題の基準は次のとおりです。${basedOn ?? "公表されている試験範囲"}`,
    samples: `クラスで使える ${name} の例題`,
    explain: `全 ${total} 問から、異なる分野の問題を ${count} 問、解説付きで紹介します。クラスレポートでは問題ごとに間違えた人数と選んだ誤答を確認できます。`,
    faqTitle: "先生からよくある質問",
    faqs: [
      { q: `${name} のクラスは無料ですか？`, a: `はい。先生は無料でクラスを作成でき、${name} のクラスに参加した生徒もその試験の全ステップとすべての統計を無料で利用できます。` },
      { q: `${name} の生徒にはアカウントが必要ですか？`, a: "いいえ。リンクを開いて名前を入力すれば、すぐに練習を始められます。任意でアカウントを作成すると、複数の端末で進捗を引き継げます。" },
      { q: "先生は何を確認できますか？", a: `誰がいつ練習したか、生徒ごとの ${name} の模擬試験の得点、苦手な分野${topics}、各問題を間違えた人数と選んだ誤答が分かります。` },
      { q: "自分で作った問題も使えますか？", a: `はい。授業のノートやプリント、過去の小テストから Tigertest でクイズを作成し、自分のクラスだけに公開して ${name} の練習に加えられます。` },
    ],
    about: "Tigertest のクラスの仕組み",
  }),
  nb: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "For lærere",
    title: `Øv gratis til ${label} med hele klassen`,
    intro: `På ett minutt kan du gi klassen ${total} øvingsspørsmål med forklaringer til ${name}. Følg fremgangen til hver elev og se hvilke feil som går igjen.`,
    create: `Opprett en gratis klasse for ${name}`,
    preview: `Se prøveeksamen for ${name} først`,
    how: "Slik fungerer en klasse",
    step: (n) => `Trinn ${n}`,
    steps: [
      { title: "Opprett klassen", body: `Logg inn, velg ${name} og gi klassen et navn. Det tar under ett minutt.` },
      { title: "Del én lenke", body: "Legg lenken på læringsplattformen, i en presentasjon eller i en gruppechat. Elevene trenger bare å oppgi navnet du kjenner dem under." },
      { title: "Velg hva dere bør repetere", body: "På klassesiden ser du hvem som har øvd, resultatene deres og hvilke temaer og spørsmål klassen oftest svarer feil på." },
    ],
    what: "Dette øver elevene på",
    study: `Elevene øver i korte økter. Spørsmål de svarer feil på, kommer tilbake til de mestrer dem. Deretter tar de hele øvingsprøver. Oppgavene følger ${basedOn ?? "den publiserte eksamensplanen"}.`,
    samples: `Eksempelspørsmål for klassen (${name})`,
    explain: `Her er ${count} av ${total} spørsmål fra ulike temaer med forklaringer. Klasserapporten viser hvor mange som svarte feil på hvert spørsmål, og hvilke alternativer de valgte.`,
    faqTitle: "Vanlige spørsmål fra lærere",
    faqs: [
      { q: `Er klassen for ${name} gratis?`, a: `Ja. Lærere oppretter klasser gratis. Elevene i klassen for ${name} får også full statistikk og alle trinnene til denne prøven uten kostnad.` },
      { q: `Trenger elevene mine kontoer for ${name}?`, a: "Nei. De åpner lenken, skriver inn navnet sitt og begynner å øve med en gang. Med en valgfri konto kan de beholde fremgangen på tvers av enheter." },
      { q: "Hva ser jeg som lærer?", a: `Du ser hvem som har øvd og når, hver elevs resultater på øvingsprøver til ${name}, de vanskeligste temaene${topics} og antallet feil og valgte feilsvar på hvert spørsmål.` },
      { q: "Kan jeg bruke egne spørsmål også?", a: `Ja. Lag en quiz på Tigertest av egne notater, oppgaveark eller gamle prøver, og del den kun med klassen som et tillegg til øvelsene til ${name}.` },
    ],
    about: "Slik fungerer klasser på Tigertest",
  }),
  fi: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Opettajille",
    title: `Harjoitelkaa maksutta koko luokan kanssa (${label})`,
    intro: `Anna luokalle minuutissa ${total} harjoituskysymystä selityksineen aiheesta ${name}. Seuraa kunkin oppilaan edistymistä ja luokan yleisimpiä virheitä.`,
    create: `Luo maksuton luokka (${name})`,
    preview: `Katso ensin harjoituskoe (${name})`,
    how: "Näin luokka toimii",
    step: (n) => `Vaihe ${n}`,
    steps: [
      { title: "Luo luokka", body: `Kirjaudu sisään, valitse ${name} ja nimeä luokka. Siihen menee alle minuutti.` },
      { title: "Jaa yksi linkki", body: "Lisää linkki oppimisalustalle, diaan tai ryhmäkeskusteluun. Oppilaat liittyvät ilmoittamalla nimen, josta tunnistat heidät." },
      { title: "Valitse kerrattavat asiat", body: "Luokan sivulta näet, ketkä ovat harjoitelleet, heidän tuloksensa sekä luokalle vaikeimmat aiheet ja kysymykset." },
    ],
    what: "Mitä oppilaat harjoittelevat",
    study: `Oppilaat harjoittelevat lyhyissä jaksoissa. Väärin vastatut kysymykset toistuvat, kunnes ne sujuvat. Sen jälkeen oppilaat tekevät kokonaisia harjoituskokeita. Harjoitusten pohjana on ${basedOn ?? "kokeen julkaistu sisältökuvaus"}.`,
    samples: `Esimerkkikysymyksiä luokallesi (${name})`,
    explain: `Tässä on ${count} esimerkkiä eri aiheista vastauksineen ja selityksineen. Kysymyksiä on kaikkiaan ${total}. Luokkaraportista näet, kuinka moni vastasi kuhunkin kysymykseen väärin ja minkä vaihtoehdon he valitsivat.`,
    faqTitle: "Opettajien usein kysymiä kysymyksiä",
    faqs: [
      { q: `Onko luokka maksuton (${name})?`, a: `Kyllä. Luokan luominen on maksutonta. Luokan ${name} oppilaat saavat käyttöönsä maksutta myös kaikki kyseisen kokeen tilastot ja harjoitteluvaiheet.` },
      { q: `Tarvitsevatko luokan ${name} oppilaat käyttäjätilin?`, a: "Eivät. He avaavat linkin, kirjoittavat nimensä ja pääsevät heti harjoittelemaan. Vapaaehtoisen tilin avulla edistyminen säilyy eri laitteilla." },
      { q: "Mitä näen opettajana?", a: `Näet, kuka harjoitteli ja milloin, oppilaiden harjoituskoetulokset (${name}), vaikeimmat aiheet${topics} sekä kunkin kysymyksen virhemäärän ja valitut väärät vastaukset.` },
      { q: "Voinko käyttää myös omia kysymyksiä?", a: `Kyllä. Tee muistiinpanoista, tehtävämonisteista tai vanhoista kokeista tietovisa Tigertestissä ja jaa se vain omalle luokallesi lisäharjoitukseksi (${name}).` },
    ],
    about: "Näin luokat toimivat Tigertestissä",
  }),
  hu: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Tanároknak",
    title: `Ingyenes gyakorlás az egész osztálynak (${label})`,
    intro: `Egy perc alatt kiadhatsz ${total} gyakorlókérdést magyarázatokkal (${name}). Nyomon követheted minden tanuló haladását és az osztály leggyakoribb hibáit.`,
    create: `Ingyenes osztály létrehozása (${name})`,
    preview: `Először megnézem a gyakorlótesztet (${name})`,
    how: "Így működik az osztály",
    step: (n) => `${n}. lépés`,
    steps: [
      { title: "Hozd létre az osztályt", body: `Jelentkezz be, válaszd ki a tesztet (${name}), és nevezd el az osztályt. Egy perc sem kell hozzá.` },
      { title: "Oszd meg a linket", body: "Illeszd be a linket az oktatási felületre, egy diára vagy a csoportos beszélgetésbe. A tanulóknak elég megadniuk azt a nevet, amelyen ismered őket." },
      { title: "Döntsd el, mit vegyetek át újra", body: "Az osztály oldalán látod, ki gyakorolt, milyen eredménnyel, és mely témákban és kérdéseknél hibázik a legtöbbet az osztály." },
    ],
    what: "Mit gyakorolnak a tanulók?",
    study: `A tanulók rövid kérdéssorokkal gyakorolnak. Az elrontott kérdések addig térnek vissza, amíg jól nem mennek. Ezután teljes gyakorlóteszteket is kitölthetnek. A feladatok alapja: ${basedOn ?? "a közzétett vizsgakövetelmények"}.`,
    samples: `Mintakérdések az osztálynak (${name})`,
    explain: `A ${total} kérdésből itt ${count} példát látsz különböző témákból, a válasz magyarázatával együtt. Az osztály jelentéséből kiderül, hogy egy-egy kérdésnél hányan hibáztak, és melyik rossz választ jelölték meg.`,
    faqTitle: "Tanárok gyakori kérdései",
    faqs: [
      { q: `Ingyenes az osztály (${name})?`, a: `Igen. A tanárok ingyen hozhatnak létre osztályt. Az osztály tanulói a teszthez (${name}) tartozó összes statisztikát és gyakorlási lépést is ingyen elérik.` },
      { q: `Kell fiók a tanulóimnak a gyakorláshoz (${name})?`, a: "Nem. Megnyitják a linket, beírják a nevüket, és rögtön gyakorolhatnak. Ha fiókot hoznak létre, más eszközön is folytathatják, ahol abbahagyták." },
      { q: "Mit látok tanárként?", a: `Látod, ki mikor gyakorolt, az egyes tanulók teszteredményeit (${name}), a legnehezebb témákat${topics}, valamint azt, hogy az egyes kérdésekre hányan adtak rossz választ, és mit jelöltek meg.` },
      { q: "Használhatom a saját kérdéseimet is?", a: `Igen. A jegyzeteidből, feladatlapjaidból vagy korábbi dolgozatokból kvízt készíthetsz a Tigertesten. Megoszthatod csak az osztályoddal is, hogy a teszt (${name}) mellett ezzel is gyakorolhassanak.` },
    ],
    about: "Így működnek az osztályok a Tigertesten",
  }),
  ro: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Pentru profesori",
    title: `Exerciții gratuite pentru toată clasa (${label})`,
    intro: `Într-un minut poți da clasei ${total} de întrebări cu explicații pentru ${name}. Vezi progresul fiecărui elev și greșelile frecvente ale clasei.`,
    create: `Creează o clasă gratuită pentru ${name}`,
    preview: `Vezi întâi testul de antrenament pentru ${name}`,
    how: "Cum funcționează o clasă",
    step: (n) => `Pasul ${n}`,
    steps: [
      { title: "Creează clasa", body: `Conectează-te, alege ${name} și dă un nume clasei. Durează mai puțin de un minut.` },
      { title: "Distribuie un link", body: "Pune linkul pe platforma școlii, într-o prezentare sau în grupul clasei. Elevii intră doar cu numele sub care îi cunoști." },
      { title: "Alege ce să recapitulați", body: "Pe pagina clasei vezi cine a exersat, rezultatele și temele și întrebările la care elevii greșesc cel mai des." },
    ],
    what: "Ce exersează elevii",
    study: `Elevii lucrează în serii scurte. Întrebările greșite reapar până când elevii le stăpânesc, apoi urmează teste complete. Exercițiile se bazează pe ${basedOn ?? "programa publicată a examenului"}.`,
    samples: `Exemple de întrebări pentru clasă (${name})`,
    explain: `Iată ${count} dintre cele ${total} de întrebări, din teme diferite, cu răspunsurile explicate. Raportul clasei arată câți elevi au greșit la fiecare întrebare și ce răspuns au ales.`,
    faqTitle: "Întrebări frecvente ale profesorilor",
    faqs: [
      { q: `Este gratuită clasa pentru ${name}?`, a: `Da. Profesorii creează clase gratuit. Elevii din clasa pentru ${name} au acces gratuit și la toate statisticile și etapele de pregătire pentru acest examen.` },
      { q: `Elevii mei au nevoie de cont pentru ${name}?`, a: "Nu. Deschid linkul, își scriu numele și încep imediat să exerseze. Un cont opțional le permite să își păstreze progresul pe mai multe dispozitive." },
      { q: "Ce văd ca profesor?", a: `Vezi cine a exersat și când, rezultatele fiecărui elev la testele pentru ${name}, temele dificile${topics} și, pentru fiecare întrebare, numărul greșelilor și răspunsurile greșite alese.` },
      { q: "Pot folosi și propriile întrebări?", a: `Da. Transformă notițele, fișele de lucru sau testele vechi într-un chestionar pe Tigertest și distribuie-l doar clasei tale pentru a completa pregătirea pentru ${name}.` },
    ],
    about: "Cum funcționează clasele pe Tigertest",
  }),
  el: ({ label, name, total, count, topics, basedOn }) => ({
    badge: "Για εκπαιδευτικούς",
    title: `Δωρεάν εξάσκηση για όλη την τάξη (${label})`,
    intro: `Ανάθεσε στην τάξη σου ${total} ερωτήσεις με επεξηγήσεις για το ${name} σε ένα λεπτό. Δες την πρόοδο κάθε μαθητή και τα πιο συχνά λάθη.`,
    create: `Δημιούργησε δωρεάν τάξη για το ${name}`,
    preview: `Δες πρώτα το δοκιμαστικό τεστ για το ${name}`,
    how: "Πώς λειτουργεί η τάξη",
    step: (n) => `Βήμα ${n}`,
    steps: [
      { title: "Δημιούργησε την τάξη", body: `Συνδέσου, επίλεξε ${name} και δώσε όνομα στην τάξη. Χρειάζεται λιγότερο από ένα λεπτό.` },
      { title: "Μοιράσου έναν σύνδεσμο", body: "Βάλε τον σύνδεσμο στην εκπαιδευτική πλατφόρμα, σε μια διαφάνεια ή στην ομαδική συνομιλία. Οι μαθητές μπαίνουν μόνο με το όνομα που τους γνωρίζεις." },
      { title: "Διάλεξε τι θα επαναλάβετε", body: "Στη σελίδα της τάξης βλέπεις ποιοι εξασκήθηκαν, τις βαθμολογίες τους και τα θέματα και τις ερωτήσεις με τα περισσότερα λάθη." },
    ],
    what: "Σε τι εξασκούνται οι μαθητές",
    study: `Οι μαθητές δουλεύουν με μικρές ομάδες ερωτήσεων. Οι ερωτήσεις στις οποίες έκαναν λάθος επανέρχονται μέχρι να τις μάθουν. Έπειτα κάνουν πλήρη δοκιμαστικά τεστ. Η εξάσκηση βασίζεται στο εξής υλικό: ${basedOn ?? "δημοσιευμένη εξεταστέα ύλη"}.`,
    samples: `Ενδεικτικές ερωτήσεις για την τάξη (${name})`,
    explain: `Εδώ θα βρεις ${count} από τις ${total} ερωτήσεις, από διαφορετικά θέματα, με επεξηγήσεις. Η αναφορά της τάξης δείχνει πόσοι μαθητές έκαναν λάθος σε κάθε ερώτηση και ποια απάντηση διάλεξαν.`,
    faqTitle: "Συχνές ερωτήσεις εκπαιδευτικών",
    faqs: [
      { q: `Είναι δωρεάν η τάξη για το ${name};`, a: `Ναι. Οι εκπαιδευτικοί δημιουργούν τάξεις δωρεάν. Οι μαθητές της τάξης για το ${name} έχουν δωρεάν πρόσβαση σε όλα τα στατιστικά και τα στάδια προετοιμασίας αυτής της εξέτασης.` },
      { q: `Χρειάζονται λογαριασμό οι μαθητές μου για το ${name};`, a: "Όχι. Ανοίγουν τον σύνδεσμο, γράφουν το όνομά τους και ξεκινούν αμέσως. Αν δημιουργήσουν λογαριασμό, η πρόοδός τους διατηρείται σε όλες τις συσκευές τους." },
      { q: "Τι βλέπω ως εκπαιδευτικός;", a: `Βλέπεις ποιοι εξασκήθηκαν και πότε, τις βαθμολογίες κάθε μαθητή στα τεστ για το ${name}, τα δυσκολότερα θέματα${topics} και για κάθε ερώτηση πόσοι έκαναν λάθος και τι επέλεξαν.` },
      { q: "Μπορώ να χρησιμοποιήσω και δικές μου ερωτήσεις;", a: `Ναι. Μετέτρεψε σημειώσεις, φύλλα εργασίας ή παλιά διαγωνίσματα σε κουίζ στο Tigertest και μοιράσου το μόνο με την τάξη σου για επιπλέον εξάσκηση στο ${name}.` },
    ],
    about: "Πώς λειτουργούν οι τάξεις στο Tigertest",
  }),
};

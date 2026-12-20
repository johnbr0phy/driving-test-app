import type { Language } from "./index";
import { MAX_CLASSES_PER_TEACHER, MAX_CO_TEACHERS } from "@/lib/classes";
import { ClassRequestError } from "@/lib/teachClient";

interface ClassErrors {
  signIn: string;
  denied: string;
  ownerEmail: string;
  teacherLimit: string;
  classLimit: string;
  inviteLimit: string;
}

const errors: Record<Language, ClassErrors> = {
  en: {
    signIn: "Please sign in again.",
    denied: "You don't have access to this class or action.",
    ownerEmail: "Use a different email address from the class owner's.",
    teacherLimit: `Co-teacher limit for this class: ${MAX_CO_TEACHERS}.`,
    classLimit: `You can have up to ${MAX_CLASSES_PER_TEACHER} classes.`,
    inviteLimit: "Too many invites today. Try again tomorrow.",
  },
  es: {
    signIn: "Vuelve a iniciar sesión.",
    denied: "No tienes permiso para acceder a esta clase o realizar esta acción.",
    ownerEmail: "Usa un correo distinto al del propietario de la clase.",
    teacherLimit: `Máximo de profesores colaboradores por clase: ${MAX_CO_TEACHERS}.`,
    classLimit: `Puedes tener hasta ${MAX_CLASSES_PER_TEACHER} clases.`,
    inviteLimit: "Demasiadas invitaciones hoy. Inténtalo mañana.",
  },
  vi: {
    signIn: "Vui lòng đăng nhập lại.",
    denied: "Bạn không có quyền truy cập lớp này hoặc thực hiện thao tác này.",
    ownerEmail: "Dùng địa chỉ email khác với email của chủ lớp.",
    teacherLimit: `Số giáo viên đồng giảng tối đa của lớp: ${MAX_CO_TEACHERS}.`,
    classLimit: `Bạn có thể có tối đa ${MAX_CLASSES_PER_TEACHER} lớp.`,
    inviteLimit: "Hôm nay bạn đã gửi quá nhiều lời mời. Hãy thử lại vào ngày mai.",
  },
  ko: {
    signIn: "다시 로그인해 주세요.",
    denied: "이 반에 접근하거나 이 작업을 수행할 권한이 없습니다.",
    ownerEmail: "반 소유자와 다른 이메일 주소를 사용하세요.",
    teacherLimit: `공동 교사는 반마다 최대 ${MAX_CO_TEACHERS}명까지 추가할 수 있습니다.`,
    classLimit: `반을 최대 ${MAX_CLASSES_PER_TEACHER}개까지 만들 수 있습니다.`,
    inviteLimit: "오늘 보낼 수 있는 초대 수를 초과했습니다. 내일 다시 시도하세요.",
  },
  zh: {
    signIn: "请重新登录。",
    denied: "你无权访问此班级或执行此操作。",
    ownerEmail: "请使用与班级创建者不同的电子邮箱。",
    teacherLimit: `每个班级最多可有 ${MAX_CO_TEACHERS} 位协同教师。`,
    classLimit: `你最多可拥有 ${MAX_CLASSES_PER_TEACHER} 个班级。`,
    inviteLimit: "今天发送的邀请过多，请明天再试。",
  },
  de: {
    signIn: "Melde dich erneut an.",
    denied: "Du hast keine Berechtigung für diese Klasse oder Aktion.",
    ownerEmail: "Gib eine andere E-Mail-Adresse als die des Klasseninhabers an.",
    teacherLimit: `Höchstzahl an zusätzlichen Lehrkräften pro Klasse: ${MAX_CO_TEACHERS}.`,
    classLimit: `Du kannst bis zu ${MAX_CLASSES_PER_TEACHER} Klassen haben.`,
    inviteLimit: "Zu viele Einladungen heute. Versuche es morgen erneut.",
  },
  fr: {
    signIn: "Reconnecte-toi.",
    denied: "Tu n’as pas accès à cette classe ou à cette action.",
    ownerEmail: "Utilise une autre adresse e-mail que celle du propriétaire de la classe.",
    teacherLimit: `Nombre maximal de coenseignants par classe : ${MAX_CO_TEACHERS}.`,
    classLimit: `Tu peux avoir jusqu’à ${MAX_CLASSES_PER_TEACHER} classes.`,
    inviteLimit: "Trop d’invitations aujourd’hui. Réessaie demain.",
  },
  it: {
    signIn: "Accedi di nuovo.",
    denied: "Non hai il permesso di accedere a questa classe o di eseguire questa azione.",
    ownerEmail: "Usa un indirizzo email diverso da quello del proprietario della classe.",
    teacherLimit: `Numero massimo di codocenti per classe: ${MAX_CO_TEACHERS}.`,
    classLimit: `Puoi avere fino a ${MAX_CLASSES_PER_TEACHER} classi.`,
    inviteLimit: "Troppe richieste di invito oggi. Riprova domani.",
  },
  pl: {
    signIn: "Zaloguj się ponownie.",
    denied: "Nie masz uprawnień do tej klasy lub czynności.",
    ownerEmail: "Użyj innego adresu e-mail niż adres właściciela klasy.",
    teacherLimit: `Maksymalna liczba współprowadzących w klasie: ${MAX_CO_TEACHERS}.`,
    classLimit: `Możesz mieć maksymalnie ${MAX_CLASSES_PER_TEACHER} klas.`,
    inviteLimit: "Za dużo zaproszeń na dziś. Spróbuj ponownie jutro.",
  },
  nl: {
    signIn: "Meld je opnieuw aan.",
    denied: "Je hebt geen toegang tot deze klas of deze actie.",
    ownerEmail: "Gebruik een ander e-mailadres dan dat van de eigenaar van de klas.",
    teacherLimit: `Maximaal aantal mededocenten per klas: ${MAX_CO_TEACHERS}.`,
    classLimit: `Je kunt maximaal ${MAX_CLASSES_PER_TEACHER} klassen hebben.`,
    inviteLimit: "Te veel uitnodigingen vandaag. Probeer het morgen opnieuw.",
  },
  pt: {
    signIn: "Inicia sessão novamente.",
    denied: "Não tens permissão para aceder a esta turma ou realizar esta ação.",
    ownerEmail: "Usa um endereço de email diferente do do titular da turma.",
    teacherLimit: `Número máximo de professores convidados por turma: ${MAX_CO_TEACHERS}.`,
    classLimit: `Podes ter até ${MAX_CLASSES_PER_TEACHER} turmas.`,
    inviteLimit: "Demasiados convites hoje. Tenta novamente amanhã.",
  },
  sv: {
    signIn: "Logga in igen.",
    denied: "Du har inte behörighet till den här klassen eller åtgärden.",
    ownerEmail: "Använd en annan e-postadress än klassägarens.",
    teacherLimit: `Högsta antal medlärare per klass: ${MAX_CO_TEACHERS}.`,
    classLimit: `Du kan ha högst ${MAX_CLASSES_PER_TEACHER} klasser.`,
    inviteLimit: "För många inbjudningar i dag. Försök igen i morgon.",
  },
  da: {
    signIn: "Log ind igen.",
    denied: "Du har ikke adgang til denne klasse eller handling.",
    ownerEmail: "Brug en anden mailadresse end klasseejerens.",
    teacherLimit: `Maksimalt antal medlærere pr. klasse: ${MAX_CO_TEACHERS}.`,
    classLimit: `Du kan have op til ${MAX_CLASSES_PER_TEACHER} klasser.`,
    inviteLimit: "For mange invitationer i dag. Prøv igen i morgen.",
  },
  ja: {
    signIn: "もう一度ログインしてください。",
    denied: "このクラスにアクセスする権限またはこの操作を行う権限がありません。",
    ownerEmail: "クラスのオーナーとは異なるメールアドレスを使用してください。",
    teacherLimit: `クラスごとに追加できる副担任は最大${MAX_CO_TEACHERS}人です。`,
    classLimit: `クラスは最大${MAX_CLASSES_PER_TEACHER}件まで作成できます。`,
    inviteLimit: "本日の招待数の上限に達しました。明日もう一度お試しください。",
  },
  nb: {
    signIn: "Logg inn på nytt.",
    denied: "Du har ikke tilgang til denne klassen eller handlingen.",
    ownerEmail: "Bruk en annen e-postadresse enn klasseeierens.",
    teacherLimit: `Maksimalt antall medlærere per klasse: ${MAX_CO_TEACHERS}.`,
    classLimit: `Du kan ha opptil ${MAX_CLASSES_PER_TEACHER} klasser.`,
    inviteLimit: "For mange invitasjoner i dag. Prøv igjen i morgen.",
  },
  fi: {
    signIn: "Kirjaudu uudelleen sisään.",
    denied: "Sinulla ei ole oikeutta tähän luokkaan tai toimintoon.",
    ownerEmail: "Käytä eri sähköpostiosoitetta kuin luokan omistaja.",
    teacherLimit: `Muita opettajia voi olla luokalla enintään ${MAX_CO_TEACHERS}.`,
    classLimit: `Sinulla voi olla enintään ${MAX_CLASSES_PER_TEACHER} luokkaa.`,
    inviteLimit: "Liian monta kutsua tänään. Yritä huomenna uudelleen.",
  },
  hu: {
    signIn: "Jelentkezz be újra.",
    denied: "Nincs jogosultságod ehhez az osztályhoz vagy művelethez.",
    ownerEmail: "Az osztály tulajdonosáétól eltérő e-mail-címet adj meg.",
    teacherLimit: `Egy osztályhoz legfeljebb ${MAX_CO_TEACHERS} társtanár tartozhat.`,
    classLimit: `Legfeljebb ${MAX_CLASSES_PER_TEACHER} osztályod lehet.`,
    inviteLimit: "Ma túl sok meghívót küldtél. Próbáld újra holnap.",
  },
  ro: {
    signIn: "Conectează-te din nou.",
    denied: "Nu ai permisiunea de a accesa această clasă sau de a efectua această acțiune.",
    ownerEmail: "Folosește o adresă de e-mail diferită de cea a proprietarului clasei.",
    teacherLimit: `Numărul maxim de profesori colaboratori pe clasă: ${MAX_CO_TEACHERS}.`,
    classLimit: `Poți avea maximum ${MAX_CLASSES_PER_TEACHER} de clase.`,
    inviteLimit: "Prea multe invitații astăzi. Încearcă din nou mâine.",
  },
  el: {
    signIn: "Συνδέσου ξανά.",
    denied: "Δεν έχεις δικαίωμα πρόσβασης σε αυτή την τάξη ή εκτέλεσης αυτής της ενέργειας.",
    ownerEmail: "Χρησιμοποίησε διαφορετική διεύθυνση email από αυτή του κατόχου της τάξης.",
    teacherLimit: `Μέγιστος αριθμός συνεκπαιδευτικών ανά τάξη: ${MAX_CO_TEACHERS}.`,
    classLimit: `Μπορείς να έχεις έως ${MAX_CLASSES_PER_TEACHER} τάξεις.`,
    inviteLimit: "Πάρα πολλές προσκλήσεις σήμερα. Δοκίμασε ξανά αύριο.",
  },
};

// The API retains its English diagnostics. Only present localized, known
// reasons to the user, including when an older server sends no issue code.
export function classErrorMessage(error: unknown, language: Language, fallback: string): string {
  if (!(error instanceof ClassRequestError)) return fallback;
  const c = errors[language];
  if (error.status === 401) return c.signIn;
  if (error.status === 403 || error.status === 404) return c.denied;
  if (error.status === 429) return c.inviteLimit;
  switch (error.issue) {
    case "teacherLimit": return c.teacherLimit;
    case "classLimit": return c.classLimit;
    case "ownerEmail": return c.ownerEmail;
    default: return fallback;
  }
}

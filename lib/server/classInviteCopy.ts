import { TRANSLATED_TEACH_COPY } from "@/components/teach/copy";
import { isLanguage, type Language } from "@/i18n";
import { CLASS_INVITE_DAYS } from "@/lib/classes";
import { reportReplyCopy } from "@/lib/reportReplyCopy";

const copy: Record<Exclude<Language, "en">, { heading: string; expiry: string }> = {
  es: {
    heading: "Invitación para colaborar en clase",
    expiry: `El enlace es de un solo uso y caduca en ${CLASS_INVITE_DAYS} días. Si no esperabas esta invitación, puedes ignorarla.`,
  },
  vi: {
    heading: "Lời mời cùng giảng dạy",
    expiry: `Liên kết chỉ dùng được một lần và hết hạn sau ${CLASS_INVITE_DAYS} ngày. Nếu không chờ lời mời này, bạn có thể bỏ qua.`,
  },
  ko: {
    heading: "공동 교사 초대",
    expiry: `이 링크는 한 번만 사용할 수 있고 ${CLASS_INVITE_DAYS}일 후에 만료됩니다. 예상하지 못한 초대라면 무시하셔도 됩니다.`,
  },
  zh: {
    heading: "协同教学邀请",
    expiry: `此链接仅可使用一次，${CLASS_INVITE_DAYS} 天后失效。如果你不认识邀请人，可以忽略此邮件。`,
  },
  de: {
    heading: "Einladung zum gemeinsamen Unterrichten",
    expiry: `Der Link ist einmalig und läuft nach ${CLASS_INVITE_DAYS} Tagen ab. Wenn du diese Einladung nicht erwartet hast, kannst du sie ignorieren.`,
  },
  fr: {
    heading: "Invitation à coenseigner",
    expiry: `Ce lien est à usage unique et expire dans ${CLASS_INVITE_DAYS} jours. Si tu n’attendais pas cette invitation, tu peux l’ignorer.`,
  },
  it: {
    heading: "Invito a collaborare come docente",
    expiry: `Il link si può usare una sola volta e scade dopo ${CLASS_INVITE_DAYS} giorni. Se non aspettavi questo invito, puoi ignorarlo.`,
  },
  pl: {
    heading: "Zaproszenie do współprowadzenia zajęć",
    expiry: `Link jest jednorazowy i wygasa po ${CLASS_INVITE_DAYS} dniach. Jeśli to zaproszenie jest niespodziewane, możesz je zignorować.`,
  },
  nl: {
    heading: "Uitnodiging om samen les te geven",
    expiry: `De link werkt één keer en verloopt na ${CLASS_INVITE_DAYS} dagen. Verwachtte je deze uitnodiging niet? Dan kun je die negeren.`,
  },
  pt: {
    heading: "Convite para lecionar em conjunto",
    expiry: `A ligação só pode ser usada uma vez e expira em ${CLASS_INVITE_DAYS} dias. Se não esperavas este convite, podes ignorá-lo.`,
  },
  sv: {
    heading: "Inbjudan att undervisa tillsammans",
    expiry: `Länken kan användas en gång och går ut efter ${CLASS_INVITE_DAYS} dagar. Om du inte väntade dig inbjudan kan du bortse från den.`,
  },
  da: {
    heading: "Invitation til at undervise sammen",
    expiry: `Linket kan kun bruges én gang og udløber efter ${CLASS_INVITE_DAYS} dage. Hvis du ikke ventede denne invitation, kan du se bort fra den.`,
  },
  ja: {
    heading: "副担任への招待",
    expiry: `このリンクは一度だけ使用でき、${CLASS_INVITE_DAYS}日後に期限が切れます。心当たりがない場合は、このメールを無視してください。`,
  },
  nb: {
    heading: "Invitasjon til å undervise sammen",
    expiry: `Lenken kan brukes én gang og utløper etter ${CLASS_INVITE_DAYS} dager. Hvis du ikke ventet denne invitasjonen, kan du se bort fra den.`,
  },
  fi: {
    heading: "Kutsu yhteisopettajaksi",
    expiry: `Linkki on kertakäyttöinen ja vanhenee ${CLASS_INVITE_DAYS} päivän kuluttua. Jos et odottanut kutsua, voit jättää sen huomiotta.`,
  },
  hu: {
    heading: "Társtanári meghívó",
    expiry: `A hivatkozás egyszer használható, és ${CLASS_INVITE_DAYS} nap múlva lejár. Ha nem vártál ilyen meghívót, figyelmen kívül hagyhatod.`,
  },
  ro: {
    heading: "Invitație de a preda împreună",
    expiry: `Linkul poate fi folosit o singură dată și expiră în ${CLASS_INVITE_DAYS} zile. Dacă nu așteptai invitația, o poți ignora.`,
  },
  el: {
    heading: "Πρόσκληση για συνδιδασκαλία",
    expiry: `Ο σύνδεσμος λειτουργεί μία φορά και λήγει σε ${CLASS_INVITE_DAYS} ημέρες. Αν δεν περίμενες αυτή την πρόσκληση, μπορείς να την αγνοήσεις.`,
  },
};

const colleague: Record<Language, string> = {
  en: "Your colleague", es: "Tu colega", vi: "Đồng nghiệp của bạn", ko: "동료 교사", zh: "你的同事",
  de: "Eine Lehrkraft", fr: "Votre collègue", it: "Un collega", pl: "Inny nauczyciel", nl: "Je collega",
  pt: "Um colega", sv: "Din kollega", da: "Din kollega", ja: "同僚の先生", nb: "Kollegaen din",
  fi: "Kollegasi", hu: "Egy kollégád", ro: "Un coleg", el: "Ένας συνάδελφος",
};

export function inviteAuthor(language: unknown, name: string): string {
  return name || colleague[isLanguage(language) ? language : "en"];
}

// The invitee may not have a Tigertest account. Use the language the teacher
// was using when they sent the invitation. Older clients get the English mail.
export function classInviteCopy(language: unknown, inviter: string, className: string) {
  if (!isLanguage(language) || language === "en") return undefined;
  const c = TRANSLATED_TEACH_COPY[language];
  const { footer, privacy } = reportReplyCopy(language).copy;
  return {
    ...copy[language],
    language, footer, privacy,
    subject: c.inviteTitle(inviter, className),
    body: c.inviteBody,
    accept: c.acceptInvite,
  };
}

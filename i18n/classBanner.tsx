// Keep the dashboard banner independent of the join form and its translations.
import type { ReactNode } from "react";
import type { EnglishLocale, Language } from "@/i18n";

interface ClassBannerCopy {
  active: (student: ReactNode, group: string, teacher: string) => ReactNode;
  leave: string;
  leaveLabel: (group: string) => string;
  confirmLeave: (group: string, teacher: string) => string;
}

const en: ClassBannerCopy = {
  active: (student, group, teacher) => <>Practicing as {student} in {group}. {teacher} sees your scores on this exam.</>,
  leave: "Leave",
  leaveLabel: (group) => `Leave ${group}`,
  confirmLeave: (group, teacher) => `Leave ${group}? ${teacher} will stop seeing your new practice.`,
};

const enGB: ClassBannerCopy = {
  ...en,
  active: (student, group, teacher) => <>Practising as {student} in {group}. {teacher} sees your scores on this exam.</>,
};

const copy: Record<Language, ClassBannerCopy> = {
  en,
  es: {
    active: (student, group, teacher) => <>Practicas como {student} en {group}. {teacher} ve tus resultados en este examen.</>,
    leave: "Salir",
    leaveLabel: (group) => `Salir de ${group}`,
    confirmLeave: (group, teacher) => `¿Salir de ${group}? ${teacher} dejará de ver tus nuevas prácticas.`,
  },
  vi: {
    active: (student, group, teacher) => <>Bạn đang luyện tập với tên {student} trong lớp {group}. {teacher} thấy kết quả của bạn cho kỳ thi này.</>,
    leave: "Rời lớp",
    leaveLabel: (group) => `Rời lớp ${group}`,
    confirmLeave: (group, teacher) => `Rời lớp ${group}? ${teacher} sẽ không còn thấy kết quả luyện tập mới của bạn.`,
  },
  ko: {
    active: (student, group, teacher) => <>{group} 반에서 {student} 이름으로 연습 중입니다. {teacher} 선생님이 이 시험의 점수를 볼 수 있습니다.</>,
    leave: "나가기",
    leaveLabel: (group) => `${group} 반 나가기`,
    confirmLeave: (group, teacher) => `${group} 반에서 나갈까요? ${teacher} 선생님은 이후의 연습 결과를 볼 수 없습니다.`,
  },
  zh: {
    active: (student, group, teacher) => <>你正以 {student} 的名字在 {group} 班练习。{teacher} 老师可以看到你这项考试的成绩。</>,
    leave: "退出",
    leaveLabel: (group) => `退出班级 ${group}`,
    confirmLeave: (group, teacher) => `要退出班级 ${group} 吗？${teacher} 老师将看不到你之后的练习成绩。`,
  },
  ja: {
    active: (student, group, teacher) => <>「{group}」で {student} として練習中です。{teacher} 先生はこの試験の練習結果を見ることができます。</>,
    leave: "退出",
    leaveLabel: (group) => `「${group}」から退出`,
    confirmLeave: (group, teacher) => `「${group}」から退出しますか？${teacher} 先生は今後の練習結果を確認できなくなります。`,
  },
  de: {
    active: (student, group, teacher) => <>Du übst als {student} in der Klasse {group}. {teacher} sieht deine Ergebnisse für diese Prüfung.</>,
    leave: "Verlassen",
    leaveLabel: (group) => `${group} verlassen`,
    confirmLeave: (group, teacher) => `${group} verlassen? ${teacher} sieht dann keine neuen Übungsergebnisse mehr von dir.`,
  },
  fr: {
    active: (student, group, teacher) => <>Tu t&apos;entraînes sous le nom de {student} dans la classe {group}. {teacher} voit tes résultats à cet examen.</>,
    leave: "Quitter",
    leaveLabel: (group) => `Quitter ${group}`,
    confirmLeave: (group, teacher) => `Quitter ${group} ? ${teacher} ne verra plus tes nouveaux résultats d'entraînement.`,
  },
  it: {
    active: (student, group, teacher) => <>Ti eserciti come {student} nella classe {group}. {teacher} vede i tuoi risultati per questo esame.</>,
    leave: "Esci",
    leaveLabel: (group) => `Esci da ${group}`,
    confirmLeave: (group, teacher) => `Vuoi uscire da ${group}? ${teacher} non vedrà più i risultati delle tue prossime esercitazioni.`,
  },
  pl: {
    active: (student, group, teacher) => <>Ćwiczysz jako {student} w klasie {group}. {teacher} widzi Twoje wyniki z tego egzaminu.</>,
    leave: "Opuść",
    leaveLabel: (group) => `Opuść klasę ${group}`,
    confirmLeave: (group, teacher) => `Opuścić klasę ${group}? ${teacher} nie zobaczy już Twoich nowych wyników ćwiczeń.`,
  },
  nl: {
    active: (student, group, teacher) => <>Je oefent als {student} in klas {group}. {teacher} ziet je resultaten voor dit examen.</>,
    leave: "Verlaten",
    leaveLabel: (group) => `Klas ${group} verlaten`,
    confirmLeave: (group, teacher) => `Klas ${group} verlaten? ${teacher} ziet je nieuwe oefenresultaten dan niet meer.`,
  },
  pt: {
    active: (student, group, teacher) => <>Estás a praticar como {student} na turma {group}. {teacher} vê os teus resultados neste exame.</>,
    leave: "Sair",
    leaveLabel: (group) => `Sair da turma ${group}`,
    confirmLeave: (group, teacher) => `Sair da turma ${group}? ${teacher} deixará de ver os resultados dos teus próximos exercícios.`,
  },
  sv: {
    active: (student, group, teacher) => <>Du övar som {student} i klassen {group}. {teacher} ser dina resultat för det här provet.</>,
    leave: "Lämna",
    leaveLabel: (group) => `Lämna ${group}`,
    confirmLeave: (group, teacher) => `Lämna ${group}? ${teacher} kan då inte längre se dina nya övningsresultat.`,
  },
  da: {
    active: (student, group, teacher) => <>Du øver dig som {student} i klassen {group}. {teacher} kan se dine resultater for denne prøve.</>,
    leave: "Forlad",
    leaveLabel: (group) => `Forlad ${group}`,
    confirmLeave: (group, teacher) => `Forlad ${group}? ${teacher} kan ikke længere se dine nye øvelsesresultater.`,
  },
  nb: {
    active: (student, group, teacher) => <>Du øver som {student} i klassen {group}. {teacher} ser resultatene dine for denne prøven.</>,
    leave: "Forlat",
    leaveLabel: (group) => `Forlat ${group}`,
    confirmLeave: (group, teacher) => `Forlate ${group}? ${teacher} kan da ikke lenger se nye øvingsresultater fra deg.`,
  },
  fi: {
    active: (student, group, teacher) => <>Harjoittelet nimellä {student} luokassa {group}. {teacher} näkee tämän kokeen harjoitustuloksesi.</>,
    leave: "Poistu",
    leaveLabel: (group) => `Poistu luokasta ${group}`,
    confirmLeave: (group, teacher) => `Poistutaanko luokasta ${group}? ${teacher} ei enää näe uusia harjoitustuloksiasi.`,
  },
  hu: {
    active: (student, group, teacher) => <>Osztály: {group}. Ezen a néven gyakorolsz: {student}. {teacher} látja a vizsgához tartozó eredményeidet.</>,
    leave: "Kilépés",
    leaveLabel: (group) => `Kilépés az osztályból: ${group}`,
    confirmLeave: (group, teacher) => `Kilépsz ebből az osztályból: ${group}? ${teacher} ezután nem látja az új gyakorlási eredményeidet.`,
  },
  ro: {
    active: (student, group, teacher) => <>Exersezi cu numele {student} în clasa {group}. {teacher} îți vede rezultatele la acest examen.</>,
    leave: "Ieși",
    leaveLabel: (group) => `Ieși din clasa ${group}`,
    confirmLeave: (group, teacher) => `Ieși din clasa ${group}? ${teacher} nu îți va mai vedea noile rezultate la exerciții.`,
  },
  el: {
    active: (student, group, teacher) => <>Εξασκείσαι με το όνομα {student} στην τάξη {group}. Ο εκπαιδευτικός σου ({teacher}) βλέπει τις βαθμολογίες σου για αυτή την εξέταση.</>,
    leave: "Αποχώρηση",
    leaveLabel: (group) => `Αποχώρηση από την τάξη ${group}`,
    confirmLeave: (group, teacher) => `Θέλεις να αποχωρήσεις από την τάξη ${group}; Ο εκπαιδευτικός σου (${teacher}) δεν θα βλέπει πλέον τα νέα αποτελέσματα της εξάσκησής σου.`,
  },
};

export function classBannerCopy(language: Language, englishLocale: EnglishLocale) {
  return language === "en" && englishLocale === "en-GB" ? enGB : copy[language];
}

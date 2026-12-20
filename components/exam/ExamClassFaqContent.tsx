"use client";

import Link from "next/link";
import { useTranslation } from "@/contexts/LanguageContext";
import type { Language } from "@/i18n";

// This entry point also appears on ordinary exam landings. Keep its copy
// separate so they do not download the whole instructor page.
interface ClassFaq {
  question: string;
  intro: string;
  link: string;
  rest: string;
}

const translated: Record<Exclude<Language, "en">, ClassFaq> = {
  es: {
    question: "¿Mis estudiantes pueden practicar con Tigertest?",
    intro: "Sí, gratis.",
    link: "Crea una clase en tigertest.io/teach",
    rest: " y comparte el enlace. Los estudiantes entran solo con su nombre. Verás quién ha practicado, sus resultados y los temas con más errores.",
  },
  vi: {
    question: "Học viên của tôi có thể luyện tập trên Tigertest không?",
    intro: "Có, hoàn toàn miễn phí.",
    link: "Tạo lớp tại tigertest.io/teach",
    rest: " rồi chia sẻ đường dẫn. Học viên chỉ cần nhập tên để tham gia. Bạn sẽ thấy ai đã luyện tập, điểm số và những chủ đề cả lớp hay làm sai.",
  },
  ko: {
    question: "학생들이 Tigertest로 연습할 수 있나요?",
    intro: "네, 무료입니다.",
    link: "tigertest.io/teach에서 수업을 만들고",
    rest: " 링크를 공유하세요. 학생은 이름만 입력하면 참여할 수 있습니다. 누가 연습했는지, 점수와 자주 틀리는 주제도 확인할 수 있습니다.",
  },
  zh: {
    question: "我的学生可以在 Tigertest 上练习吗？",
    intro: "可以，免费使用。",
    link: "在 tigertest.io/teach 创建班级",
    rest: "并分享链接。学生只需输入姓名即可加入。你可以看到谁做了练习、各自的成绩和全班最容易出错的知识点。",
  },
  de: {
    question: "Kann meine Klasse mit Tigertest üben?",
    intro: "Ja, kostenlos.",
    link: "Erstelle einen Kurs auf tigertest.io/teach",
    rest: " und teile den Link. Zum Beitritt genügt ein Name. Du siehst, wer geübt hat, die Testergebnisse und die Themen mit den meisten Fehlern.",
  },
  fr: {
    question: "Mes élèves peuvent-ils s'entraîner sur Tigertest ?",
    intro: "Oui, gratuitement.",
    link: "Créez une classe sur tigertest.io/teach",
    rest: " et partagez le lien. Les élèves entrent simplement leur nom. Vous voyez qui s'est entraîné, les notes et les thèmes les moins maîtrisés.",
  },
  it: {
    question: "I miei studenti possono esercitarsi su Tigertest?",
    intro: "Sì, gratuitamente.",
    link: "Crea una classe su tigertest.io/teach",
    rest: " e condividi il link. Gli studenti entrano solo con il nome. Vedi chi si è esercitato, i punteggi e gli argomenti con più errori.",
  },
  pl: {
    question: "Czy moi uczniowie mogą ćwiczyć na Tigertest?",
    intro: "Tak, bezpłatnie.",
    link: "Utwórz klasę na tigertest.io/teach",
    rest: " i udostępnij link. Uczniowie podają tylko imię. Zobaczysz, kto ćwiczył, wyniki testów i tematy, w których klasa popełnia najwięcej błędów.",
  },
  nl: {
    question: "Kunnen mijn leerlingen oefenen op Tigertest?",
    intro: "Ja, gratis.",
    link: "Maak een klas op tigertest.io/teach",
    rest: " en deel de link. Leerlingen hoeven alleen hun naam in te vullen. Je ziet wie heeft geoefend, de scores en de onderwerpen met de meeste fouten.",
  },
  pt: {
    question: "Os meus alunos podem praticar no Tigertest?",
    intro: "Sim, gratuitamente.",
    link: "Crie uma turma em tigertest.io/teach",
    rest: " e partilhe a ligação. Os alunos entram apenas com o nome. Pode ver quem praticou, as pontuações e os temas com mais erros.",
  },
  sv: {
    question: "Kan mina elever öva på Tigertest?",
    intro: "Ja, det är gratis.",
    link: "Skapa en klass på tigertest.io/teach",
    rest: " och dela länken. Eleverna anger bara sitt namn. Du ser vem som har övat, resultaten och vilka ämnen klassen har svårast för.",
  },
  da: {
    question: "Kan mine elever øve sig på Tigertest?",
    intro: "Ja, det er gratis.",
    link: "Opret en klasse på tigertest.io/teach",
    rest: ", og del linket. Eleverne angiver kun deres navn. Du ser, hvem der har øvet sig, deres resultater og emnerne med flest fejl.",
  },
  ja: {
    question: "生徒も Tigertest で練習できますか？",
    intro: "はい、無料です。",
    link: "tigertest.io/teach でクラスを作成",
    rest: "し、リンクを共有してください。生徒は名前だけで参加できます。誰が練習したか、得点、クラスで間違いの多い分野を確認できます。",
  },
  nb: {
    question: "Kan elevene mine øve på Tigertest?",
    intro: "Ja, det er gratis.",
    link: "Opprett en klasse på tigertest.io/teach",
    rest: " og del lenken. Elevene oppgir bare navnet sitt. Du ser hvem som har øvd, resultatene og temaene klassen gjør flest feil i.",
  },
  fi: {
    question: "Voivatko oppilaani harjoitella Tigertestissä?",
    intro: "Kyllä, maksutta.",
    link: "Luo luokka osoitteessa tigertest.io/teach",
    rest: " ja jaa linkki. Liittymiseen riittää nimi. Näet, ketkä harjoittelivat, heidän tuloksensa ja aiheet, joissa luokka tekee eniten virheitä.",
  },
  hu: {
    question: "Gyakorolhatnak a tanulóim a Tigertesten?",
    intro: "Igen, ingyen.",
    link: "Hozz létre egy osztályt a tigertest.io/teach oldalon",
    rest: ", és oszd meg a linket. A tanulóknak csak a nevüket kell megadniuk. Látod, ki gyakorolt, milyen eredménnyel, és mely témákban hibázik a legtöbbet az osztály.",
  },
  ro: {
    question: "Elevii mei pot exersa pe Tigertest?",
    intro: "Da, gratuit.",
    link: "Creează o clasă pe tigertest.io/teach",
    rest: " și distribuie linkul. Elevii intră doar cu numele. Vezi cine a exersat, rezultatele și temele la care clasa greșește cel mai des.",
  },
  el: {
    question: "Μπορούν οι μαθητές μου να εξασκηθούν στο Tigertest;",
    intro: "Ναι, δωρεάν.",
    link: "Δημιούργησε τάξη στο tigertest.io/teach",
    rest: " και μοιράσου τον σύνδεσμο. Οι μαθητές μπαίνουν μόνο με το όνομά τους. Βλέπεις ποιοι εξασκήθηκαν, τις βαθμολογίες τους και τα θέματα με τα περισσότερα λάθη.",
  },
};

export function ExamClassFaqContent({ href, english }: { href: string; english: ClassFaq }) {
  const { language } = useTranslation();
  const c = language === "en" ? english : translated[language];
  return (
    <div>
      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-50 mb-2">{c.question}</h3>
      <p className="text-gray-600 dark:text-gray-300">
        {c.intro}{" "}
        <Link href={href} className="text-brand-dark hover:text-brand-darker underline">
          {c.link}
        </Link>
        {c.rest}
      </p>
    </div>
  );
}

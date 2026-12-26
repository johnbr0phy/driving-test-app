// Remove each warning when its affected practice items and translations clear review.
const changes: Record<string, { url: string; topics: Partial<Record<Language, string>> }> = {
  CA: {
    url: "https://www.cdph.ca.gov/Programs/CCDPHP/DCDIC/SACB/CDPH%20Document%20Library/Child%20Passenger%20Safety%20Program%20%28VOSP%29/CA_Carseat_Law_Change_Poster-English.pdf",
    topics: {
      en: "child seat belt fit",
      es: "el ajuste del cinturón de seguridad infantil",
      zh: "儿童安全带是否合身的判断标准",
      ko: "어린이 안전벨트 착용 기준",
      vi: "độ vừa vặn của dây an toàn cho trẻ em",
    },
  },
  VA: {
    url: "https://www.dmv.virginia.gov/news/new-drivers-license-requirements-young-adults-take-effect-january-1-2027",
    topics: {
      en: "first licenses for ages 18 to 20",
      es: "la primera licencia para personas de 18 a 20 años",
      zh: "18 至 20 岁首次申领驾照的要求",
      ko: "18~20세의 첫 운전면허 취득 요건",
      vi: "việc cấp bằng lái lần đầu cho người từ 18 đến 20 tuổi",
    },
  },
  CO: {
    url: "https://dmv.colorado.gov/hb24-1021-motor-vehicle-minor-driver-education",
    topics: {
      en: "driver education for new permits under age 21",
      es: "la educación vial para nuevos permisos de menores de 21 años",
    },
  },
  NH: {
    url: "https://gc.nh.gov/rsa/html/xxi/265-a/265-a-14.htm",
    topics: {
      en: "suspensions for refusing a test after arrest",
      es: "la suspensión por negarse a una prueba tras el arresto",
    },
  },
};

const messages = {
  en: (topic: string) => `Rules change on January 1, 2027. Some practice answers still use earlier rules. Check the official guidance on ${topic}.`,
  es: (topic: string) => `Las normas cambian el 1 de enero de 2027. Algunas respuestas aún se basan en las normas anteriores. Consulta la guía oficial sobre ${topic}.`,
  zh: (topic: string) => `新规于2027年1月1日生效。部分练习答案仍依据旧规。请查阅官方说明，了解${topic}。`,
  ko: (topic: string) => `2027년 1월 1일부터 규정이 바뀝니다. 일부 연습 문제의 답은 이전 규정에 따릅니다. 공식 안내에서 ${topic}을 확인하세요.`,
  vi: (topic: string) => `Quy định thay đổi từ ngày 1 tháng 1 năm 2027. Một số đáp án vẫn theo quy định cũ. Hãy xem hướng dẫn chính thức về ${topic}.`,
};
type Language = keyof typeof messages;

export function DmvRuleChange({ code, lang }: { code: string; lang: Language }) {
  const change = changes[code];
  const topic = change?.topics[lang];
  if (!topic) return null;
  return (
    <p lang={lang} className="mb-3 text-sm text-gray-700 dark:text-gray-200">
      <a href={change.url} className="underline underline-offset-2">{messages[lang](topic)}</a>
    </p>
  );
}

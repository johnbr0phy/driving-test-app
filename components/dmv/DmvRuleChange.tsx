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

const guidance: Record<string, { url: string; text: Partial<Record<Language, string>> }> = {
  MD: {
    url: "https://mva.maryland.gov/your-mva-guide/businesses/bulletins-businesses/legislative-update-effective-october-1-2026",
    text: {
      en: "The Maryland Class C knowledge test now includes motorcycle safety awareness. Review how to share the road with motorcycles before you take the test.",
      es: "El examen teórico de clase C de Maryland ahora incluye preguntas sobre seguridad vial y motocicletas. Repasa cómo compartir la vía con los motociclistas.",
      vi: "Bài thi lý thuyết hạng C của Maryland hiện có câu hỏi về an toàn khi đi chung đường với xe mô tô. Hãy ôn lại nội dung này trước khi thi.",
      ko: "메릴랜드주 C종 운전면허 필기시험에는 이제 오토바이 안전에 관한 문제가 포함됩니다. 시험 전에 오토바이와 함께 도로를 이용할 때의 안전 수칙을 복습하세요.",
      zh: "马里兰州 C 类驾照笔试现已加入摩托车安全知识题。考前请复习与摩托车安全共用道路的注意事项。",
    },
  },
  WA: {
    url: "https://dol.wa.gov/about/newsroom/2026/driver-education-required-18-year-olds-starting-jan-1-2027",
    text: {
      en: "From January 1, 2027, first-time applicants who are 18 when they get their Washington license must complete driver education. This does not affect people who already have a license.",
      es: "Desde el 1 de enero de 2027, quienes tengan 18 años al obtener su primera licencia en Washington deberán completar un curso de educación vial. El requisito no afecta a quienes ya tienen licencia.",
      ko: "2027년 1월 1일부터 워싱턴주에서 처음으로 운전면허를 받을 때 만 18세인 사람은 운전 교육을 이수해야 합니다. 이미 면허가 있는 사람에게는 적용되지 않습니다.",
      zh: "自 2027 年 1 月 1 日起，在华盛顿州首次领取驾照时年满 18 岁且未满 19 岁的申请人须完成驾驶教育课程。已有驾照者不受影响。",
      vi: "Từ ngày 1 tháng 1 năm 2027, người 18 tuổi khi nhận bằng lái xe lần đầu tại tiểu bang Washington phải hoàn thành khóa học lái xe. Quy định này không áp dụng cho người đã có bằng lái.",
    },
  },
  MS: {
    url: "https://www.driverservicebureau.dps.ms.gov/sites/default/files/2025-02/1.15.2025%20Revised%20MDPS%20Driver's%20Manual.pdf",
    text: {
      en: "For a first Mississippi Class R license, the state manual lists a new requirement from July 1, 2027. Bring signed proof that you completed a certified driver education course.",
      es: "Para obtener la primera licencia de clase R en Misisipi, el manual estatal indica un nuevo requisito a partir del 1 de julio de 2027. Lleva un comprobante firmado de que completaste un curso certificado de educación vial.",
    },
  },
  MN: {
    url: "https://assets.dps.mn.gov/files/dvs/dvs-legislative-bulletin-2025.pdf",
    text: {
      en: "From January 1, 2027, work zone safety is a permanent topic on the Minnesota knowledge test. Review the work zone section of the driver’s manual.",
      es: "Desde el 1 de enero de 2027, la seguridad en zonas de obras es un tema permanente del examen teórico de Minnesota. Repasa esa sección del manual del conductor.",
      vi: "Từ ngày 1 tháng 1 năm 2027, an toàn khi đi qua khu vực thi công là chủ đề thường xuyên trong bài thi lý thuyết của Minnesota. Hãy ôn phần này trong sổ tay lái xe.",
    },
  },
};

export function DmvRuleChange({ code, lang }: { code: string; lang: Language }) {
  const change = changes[code];
  const topic = change?.topics[lang];
  const info = guidance[code];
  const text = topic ? messages[lang](topic) : info?.text[lang];
  if (!text) return null;
  return (
    <p lang={lang} className="mb-3 text-sm text-gray-700 dark:text-gray-200">
      <a href={topic ? change.url : info.url} className="underline underline-offset-2">{text}</a>
    </p>
  );
}

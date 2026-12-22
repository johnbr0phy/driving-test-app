import type { ExamConfig } from "@/lib/exams";

export const nycFoodCopy = {
  es: {
    name: "Examen de práctica del certificado de protección de alimentos de Nueva York",
    shortName: "Protección de alimentos de NYC",
    examLabel: "Examen de protección de alimentos",
    fullName: "Examen final del curso de protección de alimentos de la ciudad de Nueva York",
    trainingSets: {
      1: { name: "Peligros e higiene personal", weightLabel: "12 de 50 preguntas" },
      2: { name: "Recepción, almacenamiento y desinfección", weightLabel: "15 de 50 preguntas" },
      3: { name: "Tiempo y temperatura", weightLabel: "14 de 50 preguntas" },
      4: { name: "HACCP, plagas e inspecciones", weightLabel: "9 de 50 preguntas" },
    },
    categoryLabels: {
      nyfHazards: "Peligros y enfermedades transmitidas por los alimentos",
      nyfHygiene: "Higiene personal", nyfReceiving: "Recepción y almacenamiento",
      nyfTemperature: "Tiempo y temperatura", nyfCleaning: "Limpieza y desinfección",
      nyfFacilities: "HACCP, plagas e inspecciones",
    },
    copy: {
      guestPrompt: "para guardar tu progreso y repasar tus errores",
      trainingHeading: "Practica por tema",
      trainingSub: "Practica los temas del curso en cuatro grupos. Las preguntas que falles volverán a aparecer.",
      testsHeading: "Exámenes de práctica · 50 preguntas · 70% para aprobar",
      heroSubs: [
        "Empieza por los peligros y la higiene personal.", "Practica cada tema y luego haz un examen.",
        "Sigue practicando los temas que te cuestan más.", "Repasa tus errores y vuelve a intentarlo.",
        "Completaste los cuatro grupos y los cuatro exámenes.",
      ],
      sourceLine: "Preguntas originales basadas en el curso del Departamento de Salud de NYC y el artículo 81 del Código de Salud. Tigertest es independiente del gobierno municipal.",
    },
  },
  zh: {
    name: "纽约市食品安全证书模拟考试",
    shortName: "纽约市食品安全",
    examLabel: "纽约市食品安全证书考试",
    fullName: "纽约市卫生局食品安全课程结业考试",
    trainingSets: {
      1: { name: "食品安全危害与个人卫生", weightLabel: "每套 50 题中占 12 题" },
      2: { name: "收货、储存与消毒", weightLabel: "每套 50 题中占 15 题" },
      3: { name: "时间与温度", weightLabel: "每套 50 题中占 14 题" },
      4: { name: "HACCP、虫害防治与卫生检查", weightLabel: "每套 50 题中占 9 题" },
    },
    categoryLabels: {
      nyfHazards: "食品安全危害与食源性疾病", nyfHygiene: "个人卫生", nyfReceiving: "收货与储存",
      nyfTemperature: "时间与温度", nyfCleaning: "清洗与消毒", nyfFacilities: "HACCP、虫害防治与卫生检查",
    },
    copy: {
      guestPrompt: "以保存学习进度并复习错题",
      trainingHeading: "分主题练习",
      trainingSub: "按纽约市卫生局课程内容分为四组。答错的题目会再次出现，直到答对为止。",
      testsHeading: "模拟考试 · 每套 50 题 · 答对 70% 即可通过",
      heroSubs: [
        "四组练习，四套模拟考试。先从食品安全危害与个人卫生开始。", "每学完一个主题，就做一套模拟题。",
        "继续练习，巩固薄弱环节。", "先复习错题，再重新参加未通过的模拟考试。", "你已完成全部练习和模拟考试。",
      ],
      sourceLine: "本套原创练习题依据纽约市卫生局食品安全课程及《纽约市卫生法规》第 81 条编写。Tigertest 与纽约市政府无隶属关系。",
    },
  },
  ru: {
    name: "Пробный экзамен по пищевой безопасности в Нью-Йорке",
    shortName: "Пищевая безопасность в Нью-Йорке",
    examLabel: "Экзамен по пищевой безопасности",
    fullName: "Итоговый экзамен курса по пищевой безопасности Департамента здравоохранения Нью-Йорка",
    trainingSets: {
      1: { name: "Факторы риска и личная гигиена", weightLabel: "12 вопросов из 50" },
      2: { name: "Приёмка, хранение и дезинфекция", weightLabel: "15 вопросов из 50" },
      3: { name: "Время и температура", weightLabel: "14 вопросов из 50" },
      4: { name: "ХАССП, вредители и проверки", weightLabel: "9 вопросов из 50" },
    },
    categoryLabels: {
      nyfHazards: "Пищевые риски и заболевания", nyfHygiene: "Личная гигиена", nyfReceiving: "Приёмка и хранение",
      nyfTemperature: "Время и температура", nyfCleaning: "Мытьё и дезинфекция", nyfFacilities: "ХАССП, вредители и проверки",
    },
    copy: {
      guestPrompt: "чтобы сохранить результаты и разобрать ошибки",
      trainingHeading: "Тренировка по темам",
      trainingSub: "Четыре раздела по программе городского курса. Вопросы с ошибками повторяются до правильного ответа.",
      testsHeading: "Пробные экзамены · 50 вопросов · проходной балл 70%",
      heroSubs: [
        "Начните с факторов риска и личной гигиены.", "После тренировки пройдите пробный экзамен.",
        "Уделите больше времени сложным темам.", "Разберите ошибки и попробуйте ещё раз.", "Все тренировки и тесты завершены.",
      ],
      sourceLine: "Вопросы составлены по курсу Департамента здравоохранения Нью-Йорка и статье 81 санитарного кодекса города. Tigertest не связан с мэрией.",
    },
  },
  bn: {
    name: "নিউ ইয়র্ক সিটির খাদ্য সুরক্ষা সনদের মডেল পরীক্ষা",
    shortName: "নিউ ইয়র্ক সিটির খাদ্য সুরক্ষা",
    examLabel: "খাদ্য সুরক্ষা সনদের পরীক্ষা",
    fullName: "নিউ ইয়র্ক সিটি স্বাস্থ্য বিভাগের খাদ্য সুরক্ষা কোর্সের চূড়ান্ত পরীক্ষা",
    trainingSets: {
      1: { name: "খাদ্যঝুঁকি ও ব্যক্তিগত পরিচ্ছন্নতা", weightLabel: "50টির মধ্যে 12টি প্রশ্ন" },
      2: { name: "খাদ্য গ্রহণ, সংরক্ষণ ও জীবাণুমুক্তকরণ", weightLabel: "50টির মধ্যে 15টি প্রশ্ন" },
      3: { name: "সময় ও তাপমাত্রা", weightLabel: "50টির মধ্যে 14টি প্রশ্ন" },
      4: { name: "HACCP, ক্ষতিকর প্রাণী ও পরিদর্শন", weightLabel: "50টির মধ্যে 9টি প্রশ্ন" },
    },
    categoryLabels: {
      nyfHazards: "খাদ্যঝুঁকি ও খাদ্যবাহিত রোগ", nyfHygiene: "ব্যক্তিগত পরিচ্ছন্নতা", nyfReceiving: "খাদ্য গ্রহণ ও সংরক্ষণ",
      nyfTemperature: "সময় ও তাপমাত্রা", nyfCleaning: "পরিষ্কার ও জীবাণুমুক্তকরণ", nyfFacilities: "HACCP, ক্ষতিকর প্রাণী ও পরিদর্শন",
    },
    copy: {
      guestPrompt: "যাতে আপনার অগ্রগতি সেভ করে ভুলগুলো আবার দেখতে পারেন",
      trainingHeading: "বিষয়ভিত্তিক অনুশীলন",
      trainingSub: "কোর্সের বিষয়গুলো চার ভাগে সাজানো। ভুল উত্তর দিলে সঠিক উত্তর না দেওয়া পর্যন্ত প্রশ্নটি আবার আসবে।",
      testsHeading: "মডেল পরীক্ষা · 50টি প্রশ্ন · পাস করতে 70% দরকার",
      heroSubs: [
        "খাদ্যঝুঁকি ও ব্যক্তিগত পরিচ্ছন্নতা দিয়ে শুরু করুন।", "প্রতিটি বিষয় অনুশীলন করে মডেল পরীক্ষা দিন।",
        "কঠিন বিষয়গুলো আরও অনুশীলন করুন।", "ভুলগুলো দেখে আবার পরীক্ষা দিন।", "সব অনুশীলন ও পরীক্ষা শেষ করেছেন।",
      ],
      sourceLine: "নিউ ইয়র্ক সিটির স্বাস্থ্য বিভাগের কোর্স ও স্বাস্থ্যবিধির 81 নম্বর অনুচ্ছেদ অনুসারে তৈরি নিজস্ব প্রশ্ন। Tigertest সিটি সরকারের সঙ্গে যুক্ত নয়।",
    },
  },
} satisfies NonNullable<ExamConfig["practiceTranslations"]>;

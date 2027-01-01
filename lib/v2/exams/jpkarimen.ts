import { overallPercent, percentScale } from "../scales";
import type { ExamV2Config } from "../types";

const topics = [
  { key: "signs", name: "信号・標識と交通の基本", blurb: "信号の色や矢印、警察官の手信号、道路標識の意味を確認します。" },
  { key: "driver", name: "運転前の心得と免許", blurb: "安全に運転するための準備や免許の条件を確認します。" },
  { key: "road", name: "道路の通行方法", blurb: "横断歩道や交差点での判断、進路変更や追越しの手順を練習します。" },
  { key: "hazard", name: "踏切と坂道", blurb: "危険な場所での安全確認や速度の調整を復習します。" },
];

export const JPKARIMEN: ExamV2Config = {
  id: "jpkarimen",
  slug: "/jp-karimen",
  landingPath: "/jp/karimen",
  language: "ja",
  locale: "ja-JP",
  name: "普通仮免許学科試験の練習問題",
  shortName: "仮免学科",
  fullName: "普通自動車の仮免許学科試験",
  english: { name: "Japan Provisional Driving Licence Theory Test", shortName: "Japan Karimen", fullName: "Japan Provisional Driving Licence Theory Test for Ordinary Cars" },
  tagline: "本番と同じく、30分で50問の正誤問題に挑戦します。",
  icon: "car",
  theme: { brand: "164 80% 25%", brandDark: "164 80% 18%", brandLight: "164 80% 96%" },
  breakSeconds: 0,
  sections: [{
    key: "theory", name: "普通仮免許学科試験", shortName: "学科",
    modules: [{ module: 1, questionCount: 50, timeLimit: 30 * 60 }],
    directions: "文の内容が正しければ○、誤っていれば×を選んでください。制限時間は30分です。全50問のうち45問以上正解で合格ラインに達します。",
    scale: percentScale(50),
    domains: topics.map(t => t.key),
  }],
  tests: [1, 2, 3, 4].map(number => ({ number, name: `模擬試験 第${number}回`, heldOut: number >= 3 })),
  domainLabels: Object.fromEntries(topics.map(t => [t.key, t.name])),
  drills: topics.map(({ key, name, blurb }) => ({ key, name, section: "theory", domains: [key], blurb })),
  composite: { name: "正答率", min: 0, max: 100, unit: "%", combine: overallPercent },
  passPct: 90,
  testLength: "30分",
  copy: {
    heroSubs: ["分野を選んで練習しましょう。", "間違えた問題の解説を確認しましょう。", "模擬試験に挑戦しましょう。", "初めての問題で実力を試しましょう。", "苦手な分野を復習しましょう。"],
    sourceLine: "国家公安委員会の「交通の方法に関する教則」に基づく独自の練習問題です。警察庁や都道府県警察の公式問題ではありません。",
    scoreNote: "1問1点で、50点満点中45点以上（90％以上）が合格基準です。",
  },
};

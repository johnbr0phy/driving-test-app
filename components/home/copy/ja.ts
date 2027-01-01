import type { HomeCopy } from "../homeCopy";

const price = {
  q: "無料で始められますか？",
  a: "はい。どの試験もアカウントなしで無料で始められます。Premiumは1回の購入で、残りの問題と練習テスト、詳しい成績を利用できます。",
};
const account = {
  q: "スマホで始めた練習をパソコンで続けられますか？",
  a: "はい。無料のアカウントを作成し、両方の端末で同じアカウントにログインすると、学習記録を引き継げます。",
};
const studying = {
  q: "間違えた問題はどうやって復習できますか？",
  a: "練習セットでは、1問ごとに正解と解説を確認できます。間違えた問題は正解するまで繰り返し出題されます。",
};

export const ja: HomeCopy = {
  heroTitle: "無料で始められる練習テスト",
  findYourTest: "試験を探す",
  answeredThisWeek: "問（今週の解答数）",
  popularThisWeek: "今週人気の試験",
  popularTests: "人気の試験",
  allTests: (n) => `試験一覧（全${n}件）`,
  aboutTheTest: "試験の概要",
  aboutEachTest: "試験別の概要",
  howItWorks: "Tigertestの使い方",
  steps: [
    {
      label: "ステップ1",
      title: "スマホで練習",
      body: "答えを選ぶと、すぐに正解と解説が表示されます。間違えた問題は正解するまで繰り返し出題されます。",
    },
    {
      label: "ステップ2",
      title: "練習テストで力試し",
      body: "問題に慣れたら、練習テストに挑戦しましょう。本試験の出題範囲に沿った問題をまとめて解けます。",
    },
    {
      label: "ステップ3",
      title: "学習記録を確認",
      body: "ダッシュボードで、完了した練習セットや練習テストの成績を確認できます。苦手なところをもう一度練習しましょう。",
    },
  ],
  shotAlts: {
    phones: ["スマホで解くSATの数学問題", "スマホに表示された手術技師試験の問題", "スマホで解くCNAの練習問題"],
    desktop: "パソコンで受ける制限時間付きのSAT練習テスト",
    dashboard: "練習セットと練習テストが並ぶTigertestのDMVダッシュボード",
  },
  everyTest: "練習テスト一覧",
  testsFor: (inName) => `${inName}の試験対策`,
  usExamPrompt: "アメリカへの移住や受験の準備をしていますか？",
  seeAllTests: (n) => `すべての試験を見る（全${n}件）`,
  faqTitle: "よくある質問",
  requestTitle: "お探しの試験が見つかりませんか？",
  requestBody: "受験予定の試験を教えてください。リクエストを参考に練習テストを追加しています。",
  requestCta: "試験をリクエスト",
  usLead: (examCount) =>
    `DMVの仮免許学科試験からSAT、看護やITの資格試験まで、${examCount}種類の試験に対応しています。全問に解説があり、アカウントなしで無料で始められます。`,
  countryLead: (countryName) =>
    `${countryName}の試験に向けて、解説付きの問題で練習できます。無料で始められます。アカウントは不要です。`,
  usFaqs: (examCount) => [
    {
      q: "Tigertestとは何ですか？",
      a: `Tigertestは、全米各州のDMV仮免許学科試験、SAT、ACT、看護やITの資格試験など、${examCount}種類の試験に向けて練習できるサイトです。各試験の出題範囲に沿った問題に、1問ずつ解説が付いています。`,
    },
    price,
    account,
    studying,
    {
      q: "TigertestはDMVの公式サイトですか？",
      a: "いいえ。Tigertestは独立したサービスで、各州のDMVや試験実施機関、資格認定団体とは提携していません。",
    },
  ],
  dmv: {
    cta: "DMV仮免許学科試験",
    title: "DMVの仮免許学科試験を受けますか？",
    body: "全米50州とワシントンD.C.に対応しています。受験する州や地区の公式運転マニュアルに沿った200問で練習できます。",
    about: "DMVの練習テストについて",
    questionsOnTest: (n) => `学科試験は${n}問`,
    viewAll: "全50州を見る",
  },
  listName: (inName) => `${inName}の試験対策に使えるTigertestの練習テスト`,
  faqs: ({ local, others = 0, inName, authority }) => [
    inName === countryNames.JP
      ? {
          q: "ITパスポート試験の練習テストは本試験とどう違いますか？",
          a: "本試験は100問です。Tigertestの練習テストは1回50問で、ストラテジ系、マネジメント系、テクノロジ系の3分野から出題します。結果画面には正解数と正答率を表示します。本試験の評価点への換算や合否判定は行いません。",
        }
      : {
          q: "どの試験の対策ができますか？",
          a: local + others > 0
            ? `${inName}の${local + others}種類の試験に加え、CompTIAやAWSなどの国際資格の試験にも取り組めます。全問に解説が付いています。`
            : `${inName}では、CompTIAやAWSなどの国際資格の試験に向けて練習できます。全問に解説が付いています。`,
        },
    price,
    account,
    studying,
    {
      q: "練習問題は公式の過去問ですか？",
      a: `いいえ。公開されている出題範囲に沿ってTigertestが作成したオリジナル問題です。Tigertestは${authority}とは提携していません。`,
    },
  ],
  card: {
    questions: (n) => `全${n}問`,
    free: "無料",
    freePlusPremium: "無料で開始・Premiumあり",
    answeredThisWeek: "問（今週の解答数）",
    availableIn: (names) => `${names}で受けられます`,
  },
  search: {
    placeholder: "試験名や職種で検索",
    label: "練習テストを検索",
    clear: "検索をクリア",
    countOf: (count, total) => `全${total}件中${count}件`,
    allFree: (n) => `全${n}件の練習テストを無料で始められます`,
    noMatch: (q) => `「${q}」に一致する試験が見つかりませんでした`,
    noMatchHint: "試験名、職種、資格認定団体の名前で検索してみてください。",
  },
  pills: {
    showTestsFor: "国・地域を選択",
    testsByCountry: "国・地域別の試験",
    countryTests: (name) => `${name}の試験`,
    moreCountries: "ほかの国・地域",
    saved: "選択を保存しました。国・地域を変更しても学習記録はそのままです。",
    geo: (inName) => `現在地に合わせて${inName}の試験を表示しています。国・地域はいつでも変更できます。`,
  },
};

export const countryNames: Record<string, string> = {
  US: "アメリカ", CA: "カナダ", UK: "イギリス", IE: "アイルランド", AU: "オーストラリア", NZ: "ニュージーランド", IN: "インド",
  PH: "フィリピン", MY: "マレーシア", SG: "シンガポール", HK: "香港", AE: "アラブ首長国連邦", ZA: "南アフリカ",
  NG: "ナイジェリア", KE: "ケニア", PK: "パキスタン", SA: "サウジアラビア", ES: "スペイン", PT: "ポルトガル", BR: "ブラジル",
  RO: "ルーマニア", SE: "スウェーデン", GR: "ギリシャ", KR: "韓国", JP: "日本", NO: "ノルウェー", DK: "デンマーク", HU: "ハンガリー",
  BE: "ベルギー", FI: "フィンランド", MT: "マルタ", DE: "ドイツ", IT: "イタリア", FR: "フランス", CH: "スイス",
  PL: "ポーランド", NL: "オランダ", AT: "オーストリア",
};

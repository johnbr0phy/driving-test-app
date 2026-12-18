# G検定（ジェネラリスト検定）の出典

練習問題は全問、Tigertestが独自に作成する。公式の例題や過去問、市販の問題は使わない。Every practice question must be original.

## 日本ディープラーニング協会（JDLA）の出題範囲

- [G検定 試験出題範囲（シラバス2024）第1.4版、2026年5月11日](https://www.jdla.org/download/g%e6%a4%9c%e5%ae%9a%e3%81%ae%e8%a9%a6%e9%a8%93%e5%87%ba%e9%a1%8c%e7%af%84%e5%9b%b2-%ef%bc%88%e3%82%b7%e3%83%a9%e3%83%90%e3%82%b9%ef%bc%89g20246%ef%bd%9ev1-4/?wpdmdl=104526)（fetched 2026-12-18）。表紙、改訂履歴、本文1～4頁。2024年第6回からのシラバスで、技術分野の項目1～37と法律・倫理分野の項目1～18を参照。
- [G検定とは、2027年第1回の案内](https://www.jdla.org/certificate/general/)（fetched 2026-12-18）。対象者、試験範囲、次回の試験概要を確認。旧日程に付随する問題数や試験時間は採用しない。
- [G検定のよくある質問、試験の概要](https://www.jdla.org/g-qa/)（fetched 2026-12-18）。試験は日本語のみ。合格ラインと得点は非開示。
- [試験出題範囲の配布ページ、2024年第6回以降](https://www.jdla.org/download/g%e6%a4%9c%e5%ae%9a%e3%81%ae%e8%a9%a6%e9%a8%93%e5%87%ba%e9%a1%8c%e7%af%84%e5%9b%b2-%ef%bc%88%e3%82%b7%e3%83%a9%e3%83%90%e3%82%b9%ef%bc%89g20246%ef%bd%9ev1-4/)（fetched 2026-12-18）。掲載情報の最終更新日は2026年5月13日。版の日付にはPDFの表紙を採用。
- [G検定 新着情報、2026年11月24日掲載分まで](https://www.jdla.org/news/general/)（fetched 2026-12-18）。確認したお知らせに第1.4版より新しいシラバスの案内は見当たらない。
- [旧シラバスの配布ページ、2024年10月17日更新](https://www.jdla.org/download/g-syllabus_2021/)（fetched 2026-12-18）。適用は2024年第5回まで。練習の根拠には使用しない。

## 試験形式

- [JDLA 2027年第1回G検定の申込案内、2026年11月13日](https://www.jdla.org/news/20261113001/)（fetched 2026-12-18）。両方式とも約145問。オンラインは100分、会場は120分。受験資格の制限はなく、受験料は一般13,200円、学生5,500円（税込）。
- [JDLA G検定の受験案内とQ&A、2027年第1回](https://www.jdla.org/certificate/general/start/)（fetched 2026-12-18）。多肢選択式の知識問題。日程はオンラインが2027年1月16日、会場が1月15～17日。
- [JDLA 2026年第6回の開催結果、2026年11月24日](https://www.jdla.org/news/20261124001/)（fetched 2026-12-18）。直近のオンライン試験も約145問、100分。合格率から合格点を推定しない。

公式の分野別配点は確認できなかった。Tigertestが練習用に10分野の問題数を決め、各回50問、全4回とした。正解数は復習の目安とし、本試験の合否予測には使わない。

学習項目200件の根拠を資料別に示す（40資料、延べ352件）。F番号は `facts.py` の項目番号。「×2」は同じ項目でその資料を2回参照したことを示す。ページや節は `facts.py` の出典欄を参照。

## 人工知能の基礎、探索と知識表現

- [総務省 平成28年版 情報通信白書 第1部第4章第2節](https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h28/pdf/n4200000.pdf)（fetched 2026-12-18）。234～235頁。AIとロボットの区別、初期の探索、知識獲得の限界、機械学習への移行。 F001、F003×2、F005、F011×2、F013
- [UC Berkeley CS 188, Introduction to Artificial Intelligence, Nikhil Sharma, Josh Hug, Jacky Liang, Henry Zhu](https://inst.eecs.berkeley.edu/~cs188/textbook/textbook_full.pdf)（fetched 2026-12-18）。第1・3・4・5章は2026年12月更新。エージェント、探索、ゲーム木、報酬の割引と探索方策。CC BY-SA 4.0。 F002、F004、F006×2、F008、F009×2、F012、F015×4、F018×2、F024、F038×2
- [W3C, OWL 2 Web Ontology Language Primer (Second Edition), W3C Recommendation, 2012-12-11](https://www.w3.org/TR/owl2-primer/)（fetched 2026-12-18）。第2・3・4.2節。開世界仮説、個体間の関係、クラスの包含関係。 F010×2、F016、F019

OWL 2 Primer の編集者は Pascal Hitzler、Markus Krötzsch、Bijan Parsia、Peter F. Patel-Schneider、Sebastian Rudolph。Copyright © 2012 W3C® (MIT, ERCIM, Keio), All Rights Reserved. W3C liability, trademark and document use rules apply.

## 機械学習、評価と運用

- [Google for Developers, Machine Learning Glossary, 2026-12-11](https://developers.google.com/machine-learning/glossary)（fetched 2026-12-18）。AIと汎用性、分類・回帰、評価指標、正則化、モデルの運用、バイアスと公平性。本文は原則CC BY 4.0。 F001、F007、F011、F021×2、F026×2、F027×3、F028×2、F033×3、F034、F035×2、F040×2、F042×3、F047、F048×2、F049、F052、F060、F061×3、F064、F070、F105、F109、F121、F123、F127×2、F128×2、F131×2、F135、F136×2、F137、F138、F139、F140、F141、F142×2、F144、F179×2、F185×4、F191×2

以下の6節は scikit-learn User Guide の閲覧時の stable 版を参照。© Copyright 2007 - 2026, scikit-learn developers (BSD License).

- [1.4 Support Vector Machines](https://scikit-learn.org/stable/modules/svm.html)（fetched 2026-12-18）。ソフトマージンとカーネルトリック。 F029×2、F043×2
- [1.11 Ensembles](https://scikit-learn.org/stable/modules/ensemble.html)（fetched 2026-12-18）。ランダムフォレストと勾配ブースティングの学習方法。 F022×2、F036×2
- [2.3 Clustering](https://scikit-learn.org/stable/modules/clustering.html)（fetched 2026-12-18）。k-means法、ウォード法、デンドログラムの読み方。 F023×2、F030×2、F037
- [3.1 Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html)（fetched 2026-12-18）。通常のk分割、対象別の分割、層化、時系列の検証。 F025、F032、F039×2、F046×2
- [5.2 Permutation feature importance](https://scikit-learn.org/stable/modules/permutation_importance.html)（fetched 2026-12-18）。特徴量の重要度を測る手順と強い相関の影響。 F108×2、F132
- [12 Common pitfalls and recommended practices](https://scikit-learn.org/stable/common_pitfalls.html)（fetched 2026-12-18）。12.2節。データリーケージと前処理の順序。 F134、F143×2

## 深層学習と数理

Dive into Deep Learning 第2版のPyTorch版（2026.12.02）を参照。各巻の著者は表紙による。本文はCC BY-SA 4.0。

- [Basics, Alexander J. Smola](https://d2l.ai/pdf/parts/Dive-into-Deep-Learning-basics-pytorch.pdf)（fetched 2026-12-18）。第1～8章。線形代数と確率、損失関数、学習と計算、畳み込み、リカレントニューラルネットワーク。 F014×2、F020、F049、F050、F051×2、F053、F055×3、F056、F057×2、F058×2、F059×3、F062×2、F065、F067、F068、F071、F072、F073、F074×2、F075×2、F076、F079×2、F080×2、F081、F082×2、F087、F088×2、F089×3、F090×2、F094×2、F095×2、F096、F097×2、F100、F101、F114×2、F117、F126、F145×2、F146、F147、F151、F152、F155、F156
- [Advanced, Alexander J. Smola, Rasool Fakoor](https://d2l.ai/pdf/parts/Dive-into-Deep-Learning-advanced-pytorch.pdf)（fetched 2026-12-18）。第9～12章、第14～17章。最適化、注意機構、強化学習、生成モデル。 F017、F031×2、F041×2、F045×3、F054×2、F066×2、F071×2、F072×2、F077×2、F083×2、F084×2、F091×2、F092×2、F098、F099×2、F105、F106、F110、F112、F113×2、F121、F122、F125×2、F129、F130
- [Language Models, Alexander J. Smola](https://d2l.ai/pdf/parts/Dive-into-Deep-Learning-language-models-pytorch.pdf)（fetched 2026-12-18）。第18・19章。単語表現、マスク言語モデル、質問応答。 F103×2、F111×3、F119、F120
- [Mathematics for Deep Learning, Alexander J. Smola, Rachel Hu, Brent Werness](https://d2l.ai/pdf/parts/Dive-into-Deep-Learning-mathematics-for-deep-learning-pytorch.pdf)（fetched 2026-12-18）。第21・22・24・25章。主成分分析、偏微分、確率分布、推定と検定、情報量。 F044×2、F063、F069×2、F146、F147、F148×2、F149×2、F150×2、F153、F154×2、F155、F156

## 画像・音声の処理とモデルの軽量化

TensorFlowの各ページは更新日を併記した。別の表示がある部分を除き、本文はCC BY 4.0。

- [Intro to Autoencoders, 2026-11-05](https://www.tensorflow.org/tutorials/generative/autoencoder)（fetched 2026-12-18）。次元削減と画像のノイズ除去。 F078、F085
- [Kingma and Welling, Auto-Encoding Variational Bayes, arXiv v11, 2022-12-10](https://arxiv.org/pdf/1312.6114v11)（fetched 2026-12-18）。第3節の式(9)と付録C.2の式(12)。入力ごとに異なるガウス分布のパラメータ。 F093×3
- [Data augmentation, 2026-12-18](https://www.tensorflow.org/tutorials/images/data_augmentation)（fetched 2026-12-18）。訓練画像への変換と評価用データの扱い。 F086×2
- [Transfer learning and fine-tuning, 2026-12-18](https://www.tensorflow.org/tutorials/images/transfer_learning)（fetched 2026-12-18）。特徴抽出器の固定と重みを更新する順序。 F107×2、F115
- [Image captioning with visual attention, 2026-10-31](https://www.tensorflow.org/tutorials/text/image_captioning)（fetched 2026-12-18）。画像の説明文を作る際の自己注意と交差注意。 F104×2
- [Simple audio recognition: Recognizing keywords, 2026-12-18](https://www.tensorflow.org/tutorials/audio/simple_audio)（fetched 2026-12-18）。発話の長さをそろえる処理とスペクトログラム。 F102×2、F118
- [TensorFlow model optimization, 2026-11-12](https://www.tensorflow.org/model_optimization/guide)（fetched 2026-12-18）。推論用モデルの量子化とプルーニング。 F116、F124

## 個人情報、著作権と競争法

- [個人情報保護委員会 個人情報の保護に関する法律についてのガイドライン（通則編）、2026年6月一部改正](https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/)（fetched 2026-12-18）。2-1、3-3-3、3-3-5、3-6-3。容易な照合による識別、利用目的の通知・公表と例外、委託の範囲。 F157×2、F162×2、F178×2
- [個人情報保護委員会 個人情報の保護に関する法律についてのガイドライン（仮名加工情報・匿名加工情報編）、2026年4月一部改正](https://www.ppc.go.jp/personalinfo/legal/guidelines_anonymous/)（fetched 2026-12-18）。2-2-3-4、3-2-5。仮名加工情報を用いた識別の禁止と匿名加工情報の第三者提供。 F167×2、F176
- [個人情報保護委員会 カメラに関するQ&A、A1-14は2023年5月更新](https://www.ppc.go.jp/files/pdf/camera_QA.pdf)（fetched 2026-12-18）。2頁。顔識別機能を使う防犯カメラの利用目的。 F178×3
- [Regulation (EU) 2016/679, 2016-04-27（個人情報保護委員会掲載）](https://www.ppc.go.jp/files/pdf/gdpr-provisions-ja.pdf)（fetched 2026-12-18）。第3条第2項（a）。EU域内の人へのサービス提供と地理的適用範囲。仮訳に併記された英語条文を参照。 F172×2
- [文化審議会著作権分科会法制度小委員会 AIと著作権に関する考え方について、2024年3月15日（文化庁掲載）](https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94037901_01.pdf)（fetched 2026-12-18）。第5節。学習目的、類似性、依拠性、人による加筆。法的拘束力のない見解として扱う。 F158×2、F163、F168×2、F173
- [公正取引委員会 生成AIに関する実態調査報告書 ver.1.0 概要、2025年6月](https://www.jftc.go.jp/houdou/pressrelease/2025/jun/250606_generativeai03.pdf)（fetched 2026-12-18）。4頁。計算資源の供給制限に伴う市場閉鎖のおそれ。個別の違法性の認定は扱わない。 F161×2

## 特許、営業秘密と限定提供データ

衆議院の掲載文は制定時または改正時の条文。改正法と併読し、廃止された要件と未施行の改正は除いた。

- [衆議院 特許法（昭和34年法律第121号）、1959年4月13日公布](https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/houritsu/03119590413121.htm)（fetched 2026-12-18）。第29条第1・2項の練習では出願前に日本で公知となった第三者の独自の発明に例を絞る。第35条第1項では職務発明の要件を参照。 F159、F169×2
- [衆議院 特許法等の一部を改正する法律（平成27年法律第55号）、2015年7月10日公布](https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/18920150710055.htm)（fetched 2026-12-18）。第1条による特許法第35条第3項の新設と附則第1・2条。施行後の職務発明について事前の定めがある場合の権利の帰属。 F159
- [INPIT 知財総合支援窓口 職務発明とその規程、ウェブ版](https://chizai-portal.inpit.go.jp/faq/shokumuhatumei/)（fetched 2026-12-18）。平成27年改正の解説と職務発明規程の役割。 F159
- [INPIT 知財総合支援窓口 営業秘密管理、ウェブ版](https://chizai-portal.inpit.go.jp/faq/eigyouhimitsu/)（fetched 2026-12-18）。特許出願と秘匿の利点および限界。 F171×2
- [衆議院 不正競争防止法（平成5年法律第47号）、1993年5月19日公布](https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/houritsu/12619930519047.htm)（fetched 2026-12-18）。全部改正時の第2条第4項にある営業秘密の定義は現行第2条第6項に対応。 F164
- [INPIT 知っておきたい知的財産契約の基礎知識、2022年3月30日改訂](https://www.inpit.go.jp/content/100874703.pdf)（fetched 2026-12-18）。24頁。営業秘密の三要件と秘密として管理されているかの判断。 F164×2
- [衆議院 不正競争防止法等の一部を改正する法律（平成30年法律第33号）、2018年5月30日公布](https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/19620180530033.htm)（fetched 2026-12-18）。第1条で不正競争防止法第2条第7項に限定提供データの定義を新設。除外対象は次の改正を反映。 F174
- [衆議院 不正競争防止法等の一部を改正する法律（令和5年法律第51号）、2023年6月14日公布](https://www.shugiin.go.jp/internet/itdb_housei.nsf/html/housei/21120230614051.htm)（fetched 2026-12-18）。第1条による不正競争防止法第2条第7項の改正は2024年4月1日施行。限定提供データから営業秘密を除く。 F174

e-Govの通常の法令ページからは本文を抽出できなかった。衆議院の掲載文を引用元とし、下記のe-Gov法令APIで施行状況と条文を照合した。

- [e-Gov 法令API 特許法の改正履歴](https://laws.e-gov.go.jp/api/2/law_revisions/334AC0000000121)（read 2026-12-18）。施行済みの版を確認。
- [e-Gov 法令API 特許法、2026年6月24日施行版](https://laws.e-gov.go.jp/api/2/law_data/334AC0000000121_20260624_508AC0000000046)（read 2026-12-18）。第29条と第35条の該当箇所を照合。
- [e-Gov 法令API 不正競争防止法の改正履歴](https://laws.e-gov.go.jp/api/2/law_revisions/405AC0000000047)（read 2026-12-18）。施行済みの版を確認。
- [e-Gov 法令API 不正競争防止法、2026年5月21日施行版](https://laws.e-gov.go.jp/api/2/law_data/405AC0000000047_20260521_507AC0000000039)（read 2026-12-18）。第2条第6・7項の定義を照合。

## 開発委託とサービス提供

- [AI法研究会・日本ディープラーニング協会 生成AI開発契約ガイドライン、第1版、2025年9月](https://www.jdla.org/download/%e7%94%9f%e6%88%90ai%e9%96%8b%e7%99%ba%e5%a5%91%e7%b4%84%e3%82%ac%e3%82%a4%e3%83%89%e3%83%a9%e3%82%a4%e3%83%b3%e7%ac%ac1%e7%89%88-2025%e5%b9%b49%e6%9c%88%e5%85%ac%e9%96%8b/?wpdmdl=113041)（fetched 2026-12-18）。第2～4章。PoC、秘密保持、契約類型、成果物の権利、RAGの機能提供。契約の選択肢として扱う。 F133×2、F160×2、F166×2、F170×2、F175×2
- [JDLA 資料室、生成AI開発契約ガイドラインの掲載欄](https://www.jdla.org/document/)（fetched 2026-12-18）。本編の版と公開月を確認。
- [Peter Mell, Timothy Grance, The NIST Definition of Cloud Computing, NIST SP 800-145, 2011-09](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf)（fetched 2026-12-18）。第2節、2頁。SaaSの利用者が管理する範囲。 F165×2

## AI倫理とガバナンス

- [NIST AI 100-1, Artificial Intelligence Risk Management Framework (AI RMF 1.0), 2023-01](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf)（fetched 2026-12-18）。要約、第1・3・5節、付録C。任意の枠組みにおけるリスク許容度、透明性、説明可能性、公平性、独立した評価と人の関与。 F177×2、F181、F183×4、F189×6、F190、F192×2、F193、F195×3、F197×2、F199×2、F200
- [NIST AI 600-1, Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile, 2024-07](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)（fetched 2026-12-18）。第2節、付録A.1.6。プライバシー、環境負荷、自動化バイアス、情報の信頼性とセキュリティ、生成物の来歴。 F180、F184、F186×2、F187×2、F188、F194×3、F196、F198×2
- [総務省 平成28年版 情報通信白書 第1部第4章第3節](https://www.soumu.go.jp/johotsusintokei/whitepaper/ja/h28/pdf/n4300000.pdf)（fetched 2026-12-18）。248頁。業務の代替と労働力の補完。当時の議論に限り、現在の雇用予測には用いない。 F182×2

## 出典表示と利用条件

各機関の資料をもとにTigertestが学習項目を選び、日本語で要約した。引用は根拠の確認に必要な原文に限り、要約と区別する。資料の全文、図表、コード、演習、ロゴは転載しない。第三者の権利と各資料の個別の条件を優先し、JDLAの資料の包括的な転載許諾は確認していない。

2026年12月18日に確認した資料のライセンス表記に対応するリンクは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode) と [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。いずれも出典と変更の有無を示し、後者の翻案物を共有する場合は継承条件に従う。

- [Dive into Deep Learning, Second edition, 2026.12.02](https://d2l.ai/)（fetched 2026-12-18）。本文のライセンスと版ごとの著者表示。Basicsの初版はAston Zhang、Zachary C. Lipton、Mu Li、Alexander J. Smola。
- [UC Berkeley CS 188, Introduction to Artificial Intelligence, 2026年秋学期の案内](https://inst.eecs.berkeley.edu/~cs188/textbook/)（fetched 2026-12-18）。教科書のライセンスと更新方法。PDFの参照章はNikhil Sharmaが執筆。一部の節はArtificial Intelligence: A Modern Approachをもとにしたと明記。
- [scikit-learn FAQ, stable](https://scikit-learn.org/stable/faq.html)（fetched 2026-12-18）。BSDの表示と画像のBSD 3-Clauseに関する説明。ロゴには別の条件がある。
- [W3C Document license, 2023年1月1日発効](https://www.w3.org/copyright/document-license/)（fetched 2026-12-18）。原典URL、著作権表示、文書の位置付けと改変に関する条件。
- [デジタル庁 公共データ利用規約（第1.0版）](https://www.digital.go.jp/resources/open_data/public_data_license_v1.0)（fetched 2026-12-18）。出典、加工の表示、第三者の権利と適用除外。
- [デジタル庁 コピーライトポリシー、2026年5月12日更新](https://www.digital.go.jp/copyright-policy)（fetched 2026-12-18）。公共データ利用規約（PDL1.0）の適用範囲。
- [個人情報保護委員会ウェブサイト利用規約、2025年2月時点](https://www.ppc.go.jp/notice/kiyaku)（fetched 2026-12-18）。PDL1.0に準拠した利用条件と出典の示し方。
- [公正取引委員会 ご利用案内、ウェブ版](https://www.jftc.go.jp/kiyaku/index.html)（fetched 2026-12-18）。PDL1.0に準拠した利用条件と適用除外。
- [文化庁ホームページについて、ウェブ版](https://www.bunka.go.jp/bunkacho_homepage/index.html)（fetched 2026-12-18）。文化庁の資料に適用する文部科学省の規約を確認。
- [文部科学省ウェブサイト利用規約、2026年11月25日改正](https://www.mext.go.jp/b_menu/1351168.htm)（fetched 2026-12-18）。文化庁サイトを含む対象範囲と、出典・加工の表示、第三者の権利。

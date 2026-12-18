# ITパスポート試験（IP）

All 200 questions are original.

全200問はTigertestが作成した独自の練習問題です。IPAの過去問題や例題は使用していません。

## 出題範囲と練習テストの構成

2026年12月18日時点の試験要綱Ver.5.6とシラバスVer.6.5に基づきます。試験時間は120分で、四つの選択肢から一つを選ぶ問題が100問出ます。採点対象の92問の内訳はストラテジ系32問、マネジメント系18問、テクノロジ系42問です。残りの8問は今後の出題を検討するための問題です。

本試験では項目応答理論（IRT）で評価点を算出します。合格には総合評価点が1,000点中600点以上、かつ分野別評価点がそれぞれ1,000点中300点以上必要です。練習テストでは正解数を示します。公式の評価点には換算できません。

各回の練習テストは50問で、採点対象の構成を参考に、ストラテジ系17問、マネジメント系10問、テクノロジ系23問としました。大分類ごとの問題数は練習用に設定したものです。

| 大分類 | 1回分 | 全4回 |
| --- | ---: | ---: |
| 企業と法務 | 7 | 28 |
| 経営戦略 | 5 | 20 |
| システム戦略 | 5 | 20 |
| 開発技術 | 4 | 16 |
| プロジェクトマネジメント | 3 | 12 |
| サービスマネジメント | 3 | 12 |
| 基礎理論 | 5 | 20 |
| コンピュータシステム | 6 | 24 |
| 技術要素 | 12 | 48 |

## IPAの公式資料

試験システムの移行により2026年12月28日から試験が休止され、2027年1月下旬以降に再開する予定です。実際の日程はIPAの案内を確認してください。2027年度の試験制度見直し案は現行の出題範囲に含めていません。

- [IPA、ITパスポート試験](https://www.ipa.go.jp/shiken/kubun/ip.html), fetched 2026-12-18.
- [IPA、試験要綱・シラバス一覧](https://www.ipa.go.jp/shiken/syllabus/gaiyou.html), fetched 2026-12-18.
- [IPA、シラバス Ver.6.5](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf), fetched 2026-12-18.
- [IPA、試験要綱 Ver.5.6、3・4・7節](https://www.ipa.go.jp/shiken/syllabus/rcu1hd00000141gq-att/youkou_ver5_6.pdf), fetched 2026-12-18.
- [IPA、IP・SG・FE パンフレット](https://www.ipa.go.jp/shiken/about/gmcbt8000000cy3n-att/pamphlet_IP-SG-FE.pdf), fetched 2026-12-18.
- [IPA、試験システムの移行に伴う試験実施日程](https://www.ipa.go.jp/shiken/2026/cbt-202701-yotei.html), fetched 2026-12-18.
- [IPA、試験制度見直し案](https://www.ipa.go.jp/shiken/syllabus/henkou/2025/20260331.html), fetched 2026-12-18.

## 各問題の根拠

下記の資料を基に、架空の職場や取引に合わせて事例と数値を設定しました。特定の資料に示された手順を使う場合は、適用する条件を問題に示しています。資料ごとの出典、該当箇所と判断内容は facts.py でも確認できます。

- [情報処理推進機構「デジタルスキル標準」ver.2.0、2026年4月](https://www.ipa.go.jp/jinzai/skill-standard/dss/rcu1hd000000j76k-att/dss_ver2.0.pdf), fetched 2026-12-18. F001, F022, F034, F035, F047.
- [文部科学省「高等学校情報科『情報Ⅰ』教員研修用教材」第4章、2020年7月掲載版](https://www.mext.go.jp/content/20200722-mxt_jogai02-100013300_006.pdf), fetched 2026-12-18. F002, F009, F016, F023, F032, F042, F110, F115, F116, F120, F125, F126, F136, F157, F158, F159, F160, F171, F182, F184, F193, F194, F195.
- [財務省財務総合政策研究所「法人企業統計」キーワード解説、2015年度までの図表掲載版](https://www.mof.go.jp/pri/reference/ssc/keyword/keyword_all.pdf), fetched 2026-12-18. F003, F004, F010, F011, F015, F017, F018, F024, F025.
- [個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」令和8年6月一部改正](https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/), fetched 2026-12-18. F005, F012, F019, F026.
- [情報処理推進機構「中小企業の情報セキュリティ対策ガイドライン」第4.0版](https://www.ipa.go.jp/security/guide/sme/ug65p90000019cbk-att/sme_guideline_v4.0.pdf), fetched 2026-12-18. F006, F008, F050, F144, F161, F163, F164, F173, F174, F175, F176, F183, F185, F186, F187, F188, F196, F197, F198, F199, F200.
- [デジタル庁「デジタル・ガバメント推進標準ガイドライン 実践ガイドブック」DS-120、2026年6月12日](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/0af5ce68/20260715_resources_standard_guidelines_guideline_05.pdf), fetched 2026-12-18. F007, F013, F014, F027, F029, F030, F031, F033, F039, F041, F043, F044, F051, F054, F056, F059, F060, F061, F063, F064, F065, F066, F067, F068, F070, F071, F073, F074, F075, F077, F078, F079, F080, F081, F082, F085, F086, F088, F089, F090, F091, F092, F093, F095, F096, F097, F099, F101, F103, F105, F107, F137, F143, F148, F149, F164, F166.
- [デジタル庁「公共データ利用規約」第1.0版](https://www.digital.go.jp/resources/open_data/public_data_license_v1.0), fetched 2026-12-18. F020.
- [情報処理推進機構「ITパスポート試験 シラバス」Ver.6.5、2026年1月](https://www.ipa.go.jp/shiken/syllabus/omgdg50000005kn1-att/syllabus_ip_ver6_5.pdf), fetched 2026-12-18. F021, F036, F037, F046, F047, F052, F053, F058, F071, F074, F098, F100, F102, F108, F138, F142, F153, F154, F160, F170.
- [文部科学省「高等学校学習指導要領（平成30年告示）解説 情報編」平成30年7月](https://www.mext.go.jp/content/1407073_11_1_2.pdf), fetched 2026-12-18. F028, F035, F040, F043, F132, F169, F170, F181.
- [デジタル庁「デジタル・ガバメント推進標準ガイドライン 解説書」DS-110、2026年6月12日](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/50952dae/20260715_resources_standard_guidelines_guideline_03.pdf), fetched 2026-12-18. F028, F055, F057, F060, F062, F067, F083, F087, F094, F104, F106, F108.
- [文部科学省「高等学校情報科『情報Ⅱ』教員研修用教材」第4章、2020年6月掲載版](https://www.mext.go.jp/content/20200609-mxt_jogai01-000007843_005.pdf), fetched 2026-12-18. F032, F048, F049, F069, F091, F131, F149, F150, F162, F172.
- [文部科学省「高等学校学習指導要領（平成30年告示）解説 商業編」平成30年7月](https://www.mext.go.jp/content/1407073_15_1_1_2.pdf), fetched 2026-12-18. F034, F037, F040, F042, F045.
- [文部科学省「高等学校情報科『情報Ⅰ』教員研修用教材」第3章、2020年7月掲載版](https://www.mext.go.jp/content/20200722-mxt_jogai02-100013300_005.pdf), fetched 2026-12-18. F038, F109, F113, F114, F118, F121, F123, F124, F128, F129, F135, F141, F147.
- [内閣官房情報通信技術（IT）総合戦略室「アジャイル開発実践ガイドブック」2021年3月30日](https://www.digital.go.jp/assets/contents/node/basic_page/field_ref_resources/e2a06143-ed29-4f1d-9c31-0f06fca67afc/150a60b4/20220422_resources_standard_guidelines_guidebook_01.pdf), fetched 2026-12-18. F072, F076, F084.
- [文部科学省「高等学校情報科『情報Ⅰ』教員研修用教材」第2章、2020年9月掲載版](https://www.mext.go.jp/content/20200928-mxt_jogai01-100013300_001.pdf), fetched 2026-12-18. F111, F116, F119, F130, F142, F153, F155, F156, F165, F167, F168, F177, F178, F179, F180, F189, F190, F191, F192.
- [情報処理推進機構「試験で使用する情報技術に関する用語・プログラム言語など」Ver.5.1、2023年11月6日](https://www.ipa.go.jp/shiken/syllabus/doe3um0000002djj-att/shiken_yougo_ver5_1.pdf), fetched 2026-12-18. F112, F114, F117, F122, F124, F127, F133, F134, F139, F140, F145, F146, F151, F152.

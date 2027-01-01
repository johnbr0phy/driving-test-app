# 普通仮免許学科試験

Japan's ordinary provisional licence knowledge test, in Japanese. See
[the current source review](../../tools/jpkarimen/sources.md). The 2025 NPA
[exam statistics](https://www.npa.go.jp/publications/statistics/koutsuu/r07main.pdf#page=27)
record 1,270,945 ordinary provisional test attempts, including repeat attempts.
IT Passport and JDLA are separate domestic exams. Japanese-language practice for
overseas tests does not cover Japan's driving rules.

- Country home `/jp`, landing `/jp/karimen`, dashboard `/jp-karimen/dashboard`.
  The native bank uses v2 single answers with fixed ○ and ×. The first two forms
  feed drills. The last two are Premium and held out of drills and landing samples.
- Each of four disjoint forms has 50 statements in 30 minutes. One mark each,
  45 to pass. Chapters 1, 4, 5 and 6 contribute 12, 4, 33 and 1 respectively,
  using the provisional column and exclusions in NPA circular 46. No illustrations.
  Practice text uses ordinary kanji without the official paper's furigana.
- This bank does not cover the full licence. That exam adds five illustrated
  scenes to 90 statements. Each scene earns two marks only when all three
  decisions are correct. Do not convert those to individually scored items.
- Source locators use line numbers from `pdftotext -enc UTF-8` on the cited
  handbook. Keep form feeds in the line when counting newlines.
- Validate with `python3 -I tools/validate_v2_bank.py jpkarimen '{"1":{"theory":{"1":50}},"2":{"theory":{"1":50}},"3":{"theory":{"1":50}},"4":{"theory":{"1":50}}}'`.
  Route, sample and guest-access tests are in `tests/jp-karimen.test.cjs`.

- **P&C Insurance** (property and casualty producer exam, general portion, `/property-casualty-insurance/*`, landing `/property-casualty-insurance-practice-test`): `data/property-casualty-questions.json`, built with the state banks from `tools/pnc/` by `python3 -I tools/statefamily/build.py pnc` (edit `tools/pnc/national.json` or `tools/pnc/states/<st>.json`, never the built JSON) (200 questions: general 28, policy 28, homeowners 36, auto 36, commercial 32, liability 24, other 16), test IDs 3801-3804, sets 3801-3804 (by topic), state `PNC`, 70% pass. 7/7/9/9/8/6/4 per test. Never state law.

State versions use three mixed practice tests followed by the original full-length exam. The short tests divide the reviewed state bank and include general and state-law questions in each. See [state practice tests](../claude/v1-engine.md).

## Combined producer papers

- [Nebraska 13-04](../insurance-state-sources/pc-ne.md) has 150 scored items in 150 minutes. The passing score is 105. PSI integrates state law by subject. The practice mix rounds those percentages to whole questions.
- [Maine 12-ME-03](../insurance-state-sources/pc-me.md) has 100 general questions and 40 state questions in 210 minutes. Pearson VUE reports a scaled passing score of 70. The 70% practice target does not convert a raw score to a scaled result.

Both forms omit unscored items. Edit the state source files under `tools/pnc/states/` and rebuild with `python3 -I tools/statefamily/build.py pnc`.

## Homeowners form editions

Homeowners limits changed with the 2022 ISO forms. Shared questions whose answer depends on the edition (PC-HO-011 to 014 and 030 to 032) name HO-3 (05 11) in the stem. New York's outline names the 2011 policy. Ohio's names the 2022 policy, so `tools/pnc/states/oh.json` overrides HO-012 and HO-013 with the 2022 limits. The other outlines read on 2027-01-01 name no edition. The 2022 figures were read in [North Carolina Rate Bureau circular P-25-5](https://www.ncrb.org/Portals/0/ncrb/circular%20letters/property/2025/P-25-5%20Advisory%20Notice%20to%20Poicyholders%20-%20NC%20Homeowners%202027.pdf), which reprints them for North Carolina.

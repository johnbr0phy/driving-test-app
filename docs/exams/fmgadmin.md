# FortiManager Administrator

Fortinet NSE 6 FortiManager 7.6 Administrator (`fmgadmin`) uses v2 for the current track's multiple-choice and drag-and-drop formats. Routes: `/fortimanager-administrator/dashboard`, shared `/fortimanager-administrator/test/1` and `/fortimanager-administrator/practice/1`, and `/fortimanager-administrator-practice-test`. Fortinet's current exam page, checked November 28, 2026, specifies 30 to 40 questions in 70 minutes, English and Japanese, FortiManager 7.6.1 and FortiOS 7.6. It reports pass or fail without a published numeric cutoff. The current NSE 6 Secure Networking track additionally requires an active NSE 4 certification; this bank covers the FortiManager exam only.

The 200 original items comprise two nonoverlapping 40-question tests and 120 additional drill-only items. Each test has 36 single-choice and four tap-based matching matrices in 70 minutes. Across the bank, 180 items are single-choice and 20 are matrices. This is an editorial format mix: matrices represent relational drag-and-drop concepts, not Fortinet's interface or actual item mix. Scores are percent correct, with all-or-nothing credit per item. The default 70% goal is an editorial study target, not an official pass rule or prediction. Only Test 2 is held out. Six disjoint drills use Test 1 and the drill-only items, giving eight completable dashboard steps. No Basics skills are assigned.

| Domain | Source segment | Pool | Each test | Eligible drill pool |
| --- | --- | ---: | ---: | ---: |
| Administration | ADM | 35 | 7 | 28 |
| Device manager | DEV | 45 | 9 | 36 |
| Policy management | POL | 25 | 5 | 20 |
| Objects and imports | OBJ | 25 | 5 | 20 |
| Advanced configuration | ADV | 25 | 5 | 20 |
| Troubleshooting | TRB | 45 | 9 | 36 |

The five official ranges are Administration 15-25%, Device manager 20-30%, Policy and objects 25-35%, Advanced configuration 10-20%, and Troubleshooting 20-30%. Practice allocations of 7/9/10/5/9 out of 40 fall within all five ranges. Policy and objects is split into two disjoint drill domains, `fmgPolicy` and `fmgObjects`; the other domain keys are `fmgAdmin`, `fmgDevices`, `fmgAdvanced` and `fmgTrouble`. Optional shared half-length mode selects every other item for 20 questions in 35 minutes; its rounded topic and format mix may differ from the full test.

Editable rows, specification, source map and builder are under `tools/practice/fmgadmin/`. Run `python3 tools/practice/fmgadmin/build.py`, then `python3 -I tools/validate_v2_bank.py fmgadmin '{"1":{"fmg":{"1":40}},"2":{"fmg":{"1":40}},"0":{"fmg":{"1":120}}}'`. Built data: `data/v2/fmgadmin/questions.json`; section `fmg`, module 1; test IDs `FMGA-T1-001` through `FMGA-T1-040` and `FMGA-T2-001` through `FMGA-T2-040`; drill-only IDs `FMGA-D-001` through `FMGA-D-120` with `test: 0`. Canonical source IDs use prefix `FMGA` and the segments above; the ten approved pilot rows retain their `FMGA-PILOT` source IDs. `source-ids.json` maps built IDs to source IDs, and `fact-map.json` maps every built ID to an official URL and locator. `FMGADMIN` is the specification state code; no v1 numeric ID block is allocated.

Region GLOBAL, IT certifications hub, existing lock icon and Security+ tiger set. All eight existing expressions were visually checked; the crown sits directly on the tiger's fur with no other headwear. Brand HSL 241/70/57 passes white-text contrast (6.63:1) and theme separation against the current registry and CSS. The standard Premium purchase is US $9.99, with visitor-local pricing where available. Administration, Device manager, Policy management and Test 1 are free. Objects and imports, Advanced configuration, Troubleshooting, Test 2 and full stats use the shared Premium gate. The landing retains the generic class FAQ, as on FortiGate; no shared teacher-list behavior changes. Sitemap and llms routes derive the exam from the catalog and facts.

Sources and limitations are in `tools/practice/fmgadmin/sources.md`. Product facts follow the official FortiManager 7.6.1 Administration Guide. No official sample, past, leaked or commercial questions are used. These selected topics do not replace the full documentation, recommended hands-on experience or labs. There is no official score conversion, certification prediction or claim of vendor affiliation.

Japanese practice at `/jp/fortimanager-administrator` shares English question IDs, grading and access. [Fortinet](https://training.fortinet.com/local/staticpage/view.php?page=fortimanager_administrator_exam) lists Japanese for FortiManager Administrator. The landing remains on index hold.

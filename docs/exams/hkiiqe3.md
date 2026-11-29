# Hong Kong IIQE Paper III: Long Term Insurance

V1 exam `hkiiqe3`, state code `HKIIQE3`, prefix `HKIIQE3-`, idBase 56800. App route `/iiqe-paper-3`, landing `/iiqe-paper-3-practice-test`. Four 50-question English single-answer practice tests use store IDs 56801-56804 and a 70% pass line. Training sets have their own progress records at IDs 56801-56804: Principles and Life Plans (60), Riders and Medical Benefits (48), Policy Provisions and Values (48), Applications and Claims (44). None exceeds the 60-question split threshold, giving eight fresh dashboard steps. Shared dynamic practice, test and results routes are used; only five thin static wrappers are added.

The official PEAK handbook effective 1 September 2026 gives Paper III 50 multiple-choice questions in 75 minutes, presented in English and Chinese, with 70% required to pass. The owner still lists the 2022 syllabus and Study Notes. Printed page vi weights the five chapters 10/20/24/24/22%; practice uses 5/10/12/12/11 questions per test. Our practice is untimed and English only, with one answer from four options. It does not recreate statement-combination items. The four tests partition the 200-question bank; topic training reuses that bank.

| Category | Pool | Per test |
| --- | ---: | ---: |
| iiqe3Principles | 20 | 5 |
| iiqe3Types | 24 | 6 |
| iiqe3Annuities | 16 | 4 |
| iiqe3Disability | 16 | 4 |
| iiqe3Accident | 16 | 4 |
| iiqe3Medical | 16 | 4 |
| iiqe3Provisions | 24 | 6 |
| iiqe3Values | 24 | 6 |
| iiqe3Application | 24 | 6 |
| iiqe3Underwriting | 20 | 5 |

Source files and factual locators: `tools/serial20261128/hkiiqe3/`; source register `sources.md`; build command `python3 tools/serial20261128/hkiiqe3/build.py`; built bank `data/hkiiqe3-questions.json`; bank module `lib/banks/hkiiqe3.ts`. Policy provisions in the notes are representative and actual insurer terms vary. The original source bank exists; independent review and release validation are separate requirements, not asserted complete by this documentation.

Regulatory scope: current GL16/GL34 full text and several IA sales-guideline downloads could not be retrieved directly. Older notes do not establish current governance, commission, gift-exception, FNA-exemption or fulfillment-ratio detail. Such details are excluded; the source register records the accessible 2025/2026 illustration supplements. Changing numerical caps, official source cases and sample questions are not used.

Hong Kong region and insurance/securities catalog group. Existing shield icon and insurance tiger alias; no new artwork. Theme HSL 261/25%/48%, checked against main, open PR branches and parked checkpoints, including reserved Paper II HSL 261/75%/48%; white-text contrast 5.69:1. Dark values come from the shared theme generator, with only this exam's block added.

Premium follows existing regional pricing (`lib/pricing.ts`: HKD 78) and shared locks. Sets 1-2 provide 108 free training questions and Tests 1-2 are free. Premium adds 92 training questions in Sets 3-4, Tests 3-4 and full stats. Existing exceptions for started work and class access remain shared behavior.

The catalog, exam facts and dates feed the generated sitemap and llms routes. Parent integration must regenerate training parts, source metadata and landing dates, complete exact-bank reviews and required checks, and capture the actual light/dark mobile/desktop screenshots at `public/landing/hkiiqe3-*`. Static wiring alone does not establish runtime or visual validation.

# caribo spec

- Exam: RIBO Level 1 Entry-Level Broker Exam (Registered Insurance Brokers of Ontario), region CA.
- id `caribo`, state code `CARIBO`, idBase 58600 (tests 58601 to 58604, sets 58601 to 58604),
  prefix `CARIBO-`, slug `/ribo`, landing `/ribo-practice-test`, pass 75% (RIBO: "at least 75%").
- Blueprint: RIBO Level 1 Examination Blueprint, effective January 1, 2025: General Insurance and
  Industry Knowledge 25%, Personal Lines Automobile 25%, Personal Lines Habitational 25%,
  Commercial Lines 20%, Travel 5%. Per 50-question test: 13 / 12 / 12 / 10 / 3.

| Category | Label | Segment | Per test | Pool |
|---|---|---|---|---|
| riboRegulation | RIB Act, Regulation 991 & Regulators | REG | 5 | 20 |
| riboConduct | Conduct, Disclosure & Privacy | CON | 4 | 16 |
| riboPrinciples | Insurance Principles & the Industry | PRI | 4 | 16 |
| riboAutoPolicy | OAP 1: Policy, Liability & Cancellation | APO | 4 | 16 |
| riboAutoBenefits | Accident Benefits, Uninsured & DCPD | ABN | 4 | 16 |
| riboAutoDamage | Loss or Damage, Claims & Market Rules | ADM | 4 | 16 |
| riboHomeForms | Home Policy Forms, Coverages & Perils | HFO | 4 | 16 |
| riboHomeTerms | Statutory Conditions, Valuation & Claims | HTE | 4 | 16 |
| riboHomeSpecial | Condo, Tenant, Water & Special Risks | HSP | 4 | 16 |
| riboComProperty | Commercial Property & Business Interruption | CPR | 5 | 20 |
| riboComLiability | Commercial Liability, Cyber & Auto | CLI | 5 | 20 |
| riboTravel | Travel Insurance | TRV | 3 | 12 |

Training sets: General Insurance & Industry Knowledge (52), Personal Lines Automobile (48),
Personal Lines Habitational (48), Commercial Lines & Travel (52). Eight dashboard steps.

Build: `python3 -I tools/caribo/build.py`, then the validator with the pools above.

# London taxi driver SERU

Transport for London requires the Safety, Equality and Regulatory Understanding assessment for London black-cab driver licensing. Existing taxi drivers take it at renewal until they have passed it. The assessment for London private hire drivers has its own handbook and its own Tigertest exam, `ukseru`.

The official taxi assessment has 36 questions, lasts approximately one hour and has a 60% pass mark. Candidates can consult TfL's taxi driver handbook. Tigertest uses the v2 engine for the mix of single-answer questions, choose-two items, passage-based questions and missing-word dropdowns. Each of its two 60-minute mocks gives one point per complete item. A full practice test requires 22 of 36 correct to complete the step. TfL does not publish topic weights or the breakdown by question format.

The six drills cover fares and payments, accessible journeys, safeguarding and customer service, stopping and ranks, driver safety, and licensing and the vehicle. Each domain has 20 original questions. Six go into each practice test and eight are drill-only. The six drills and two tests provide eight dashboard steps. Only Test 2 is held out of drills. Drill passages and practice fares are original scenarios.

The exam ID is `ukcabseru`, its section is `cabSeru` and its question prefix is `CABSERU`. The UK catalog lists it with workplace and trade certificates. The landing is `/london-taxi-seru-practice-test` and the dashboard is `/london-taxi-seru/dashboard`. The charcoal cab theme (214 9% 17%, white contrast 14.26:1) uses the existing London SERU taxi-driver tiger. Premium uses the standard v2 access rules for professional exams.

Each authoring file under `tools/ukcabseru/` corresponds to one domain and records a handbook reference per question. Rebuild with `python3 -I tools/build_v2_bank.py ukcabseru`. The [source ledger](../../tools/ukcabseru/sources.md) lists the handbook, the assessment notice and current policy checks.

# Certification picks, 2026-12-22

Area: software testing, project management, agile, service management, business analysis, Salesforce.
All six passed scripts/check-duplicates.ts on 2026-12-22. Builds stopped the same day to save credits.
Demand is a judgement from the exam type and the paid practice courses on sale; no candidate counts were found.

| Order | Id | Exam | Why | State |
|---|---|---|---|---|
| 1 | sfagentforce | Salesforce Agentforce Specialist | Salesforce's current AI focus, open Trailhead sources | facts done, no questions |
| 2 | istqbai | ISTQB CT-AI v2.0 | April 2026 syllabus, free PDF; English v1.0 ends April 21, 2027 | 200 questions written, reviews unfinished |
| 3 | istqbta | ISTQB Advanced Test Analyst v4.0 | next step after Foundation, free syllabus, 45 questions | not started |
| 4 | sfdata360 | Salesforce Data 360 Consultant | consultant-level, renamed 2026; confirm weights and pass mark on the official guide | not started |
| 5 | istqbtm | ISTQB Advanced Test Management v3.0 | QA leads, free syllabus, 50 questions | not started |
| 6 | sfadmin2 | Salesforce Platform Administrator II | next step for sfadmin holders; confirm the current official outline first | not started |

Reserve: ISTQB Test Automation Engineering v2.0 (40 questions, 90 minutes, free syllabus).

Skipped: SAFe (framework.scaledagile.com returns 403 to scripts), PRINCE2 Agile and PMI-RMP (paid books), Atlassian ACP-120 (merging with ACP-620 in January 2027), ServiceNow (blueprint not readable in an earlier attempt).

## Rows for tools/queue/backlog.json

They are not in that file yet, and the builds need them there.

```json
[
  {
    "id": "sfagentforce",
    "name": "Salesforce Certified Agentforce Specialist",
    "owner": "Salesforce",
    "region": "GLOBAL",
    "engine": "v1",
    "siblings": [
      "sfadmin",
      "sfai",
      "sfservice"
    ],
    "sells": 1.0,
    "search": [
      "agentforce specialist",
      "salesforce ai specialist"
    ]
  },
  {
    "id": "istqbai",
    "name": "ISTQB Certified Tester AI Testing (CT-AI) v2.0",
    "owner": "ISTQB",
    "region": "GLOBAL",
    "engine": "v1",
    "siblings": [
      "istqb"
    ],
    "sells": 1.0,
    "search": [
      "istqb ct-ai",
      "istqb ai testing"
    ],
    "notDuplicate": "CT-AI is a separate specialist certificate with its own 2026 syllabus on testing AI systems. Its prerequisite, the Foundation Level (istqb), covers general testing."
  },
  {
    "id": "istqbta",
    "name": "ISTQB Certified Tester Advanced Level Test Analyst (CTAL-TA) v4.0",
    "owner": "ISTQB",
    "region": "GLOBAL",
    "engine": "v1",
    "siblings": [
      "istqb"
    ],
    "sells": 1.0,
    "search": [
      "ctal-ta",
      "istqb advanced test analyst"
    ],
    "notDuplicate": "Advanced Level Test Analyst has its own syllabus and exam at a higher level than the Foundation Level (istqb)."
  },
  {
    "id": "sfdata360",
    "name": "Salesforce Certified Data 360 Consultant",
    "owner": "Salesforce",
    "region": "GLOBAL",
    "engine": "v1",
    "siblings": [
      "sfsales",
      "sfservice"
    ],
    "sells": 1.0,
    "search": [
      "data 360 consultant",
      "salesforce data cloud consultant"
    ]
  },
  {
    "id": "istqbtm",
    "name": "ISTQB Certified Tester Advanced Level Test Management (CTAL-TM) v3.0",
    "owner": "ISTQB",
    "region": "GLOBAL",
    "engine": "v1",
    "siblings": [
      "istqb"
    ],
    "sells": 1.0,
    "search": [
      "ctal-tm",
      "istqb advanced test manager"
    ],
    "notDuplicate": "Advanced Level Test Management has its own syllabus and exam on planning, risk, estimation and teams, at a higher level than the Foundation Level (istqb)."
  },
  {
    "id": "sfadmin2",
    "name": "Salesforce Certified Platform Administrator II",
    "owner": "Salesforce",
    "region": "GLOBAL",
    "engine": "v1",
    "siblings": [
      "sfadmin"
    ],
    "sells": 1.0,
    "search": [
      "platform administrator ii",
      "salesforce advanced administrator"
    ],
    "notDuplicate": "Platform Administrator II is the separate advanced exam with its own guide; sfadmin covers the entry Platform Administrator exam, which is its prerequisite."
  }
]
```

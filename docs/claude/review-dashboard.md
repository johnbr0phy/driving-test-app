# Review dashboard: student reports that wait for John

John's review dashboard is a separate Cloudflare Worker, `tigertest-dash` (`REVIEW_DASHBOARD_URL` in `lib/adminTabs.ts`, behind Cloudflare Access). Its code lives in Cloudflare, not in this repository. Since Dec 14 2026 it also shows the student reports the question audit could not settle, because John asked for them there, laid out so his call is clear ("Question said this. Answer is this, student said "xxxxx". I've researched and found this out but I still don't know. Should we do this, this or this?").

## How they get there

No change to the Worker. Its questions API already asks John questions for agents, and a held report fits it:

- `POST /api/questions` with `text` (the title, 500 characters at most), `context` (Markdown: `**bold**`, lines starting `- `, line breaks; 4,000 at most), `options` (2 to 4 buttons, 120 each), `free_text: true` (his "Answer something else" box), `session` and `lane`. Answers `{ id: "Q-12", ... }`.
- `GET /api/open-items?session=...` lists that session's open questions and the answered ones not yet picked up. `POST /api/questions/{id}/relayed` marks one picked up; `POST /api/questions/{id}/close { reason }` closes one.
- `/api/*` needs a Cloudflare Access service token (the Worker checks `common_name` against its `API_CLIENT_ID`). It is sent as the `CF-Access-Client-Id` and `CF-Access-Client-Secret` headers.

`lib/reviewDashQuestion.ts` (pure) turns a held report's decision card (`lib/heldReportCard.ts`) into one question: the title says which exam and question; the body runs Question said (the stem and options, the marked one in bold), Answer is, Student said (reason, then their words in quotes), I've researched and found (every line the audit kept, oldest dropped first if it runs long), I still don't know, and Should we do this, this or this? with what each button does: what happens to the question and what the student gets. Buttons, at most 4, in this order: change the answer (only when the audit named the right one), the marked answer is right, keep it as is, tell the student it's fixed (only once a fix merged), reword, close with no email. What is not a button is typed: `close`, `change: <the answer>`, or any other words to have the question reworded that way.

`lib/server/reviewDash.ts` (`syncHeldReportsToDash()`), run by `/api/cron/review-dash` hourly at :35:

1. Reads the dashboard's open items for session `tigertest-held-reports` (other agents' questions are left alone).
2. For each answered one, finds the report by `dashQuestionId` and acts on the answer through `decideHeldReport()` (`lib/server/heldReportDecision.ts`, the same as the Ops tab). If the answer can't be used (not a choice, or "fixed" before a fix merged), the report is asked again with the reason on top (`dashProblem`). Either way the answer is marked picked up.
3. Closes an open dashboard question whose report is no longer held (John decided on the Ops tab).
4. Posts every held report not on the dashboard yet (30 a run at most), storing `dashQuestionId`, `dashButtons` (button label to decision) and `dashPostedAt` on the report.

`?dry=1` counts and changes nothing. The daily held-reports email to John (`/api/cron/report-replies`) links to the dashboard once it is set up, and to the Ops tab before that.

## Setup

Set `REVIEW_DASH_CLIENT_ID` and `REVIEW_DASH_CLIENT_SECRET` on Vercel (Production) to the dashboard's Access service token, the one its `API_CLIENT_ID` names. Until both are set the cron does nothing and held reports stay on the Ops tab only. The student's words stay between this site, Firestore and the dashboard's Access login; never put them in GitHub (the repository is public).

## Reports that only need his okay

Since Dec 30 2026 no student is emailed without John's okay, so a report the audit did settle (right, fixed or removed) is posted here too when the student left an email. Its title asks him to okay the reply, and its buttons are that reply, any way to overrule it, and close with no email. A call to change or reword drops the old question id from the report, so he is asked again to okay the "we fixed it" email once the change merges.

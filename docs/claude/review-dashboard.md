# Review dashboard: student reports that wait for John

John's review dashboard is a separate Cloudflare Worker (`REVIEW_DASHBOARD_URL` in `lib/adminTabs.ts`, behind Cloudflare Access). Its code lives in Cloudflare, not in this repository. It reads GitHub for most of what it shows; since Dec 14 2026 it can also show the student reports the question audit could not settle, because John asked for them there, laid out so his call is clear ("Question said this. Answer is this, student said "xxxxx". I've researched and found this out but I still don't know. Should we do this, this or this?").

## The feed

`app/api/review/held-reports/route.ts`, on the site's own domain.

- Auth: `Authorization: Bearer <REVIEW_FEED_TOKEN>`. The same random secret (at least 32 characters) is set on Vercel (Production) and as a Worker secret. Without it set, the feed answers 401 to everyone.
- `GET` returns `{ cards: HeldReportCard[], generatedAt }`, oldest first. The card type is in `lib/heldReportCard.ts`: `examName`, `questionId`, `reportedAt`, `question` (null when it left the bank), `options`, `markedAnswer`, `studentSaid { reason, words }`, `found` (lines), `unclear`, and `choices` (each `{ decision, label, email, question, detail?, needsDetail? }`: `email` says what the student gets, `question` what happens to the question).
- `POST { id, decision, detail? }` is John's call, the same as the Questions tab (`decideHeldReport()` in `lib/server/heldReportDecision.ts`). `detail` is required for `change` and `reword` (prefilled from the choice's `detail`; John may edit it). Answers `{ ok, reply }`: `sent`, `already`, `failed` (the daily run retries), `none` (no email), or `after_fix` (sent to the next audit run; the student is emailed once the change merges). 409 when the report is already settled, or for `fixed` before a fix has merged.

## In the Worker

One section, "Student reports waiting for you (n)", one card per report, in this order: exam and question id; Question (the stem, then the options with the marked one in bold); Marked answer; Student said (reason, then their words in quotes); What we found (the `found` lines); Still unclear; then "What should we do?" with one button per choice, its `email` and `question` lines under it. `change` and `reword` open a text box prefilled with `detail` before sending. Confirm before each send, show the result, and drop the card once decided. The student's words and the cards stay inside the Worker's Access login; never put them in GitHub (the repository is public).

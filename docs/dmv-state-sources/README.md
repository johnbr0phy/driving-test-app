# DMV state landing facts: source check

The facts on the DMV state landings (`data/stateLandingData*.ts`: `retakeInfo`,
`onlineTestInfo`, `notableRules`, `handbookUrl`) were written without a
recorded source. This folder records each check against an official page:
what was read, when, and what changed. A fact is changed only from an
official source read on the date given.

## Status (Dec 7 2026)

Checked so far: two items. The other facts for all 51 states are unchecked.

| State | Fact | Official source | Read | Result |
|---|---|---|---|---|
| AK | Manual link | `doa.alaska.gov/dmv/dlmanual/dlman.pdf` redirects to the DMV home page; the manual is at https://dmv.alaska.gov/media/t5ef5vi2/dlman.pdf | 2026-12-07 | Link replaced |
| FL | Driving hours under 18 | https://www.flhsmv.gov/driver-licenses-id-cards/licensing-requirements-teens-graduated-driver-license-laws-driving-curfews/ : 16-year-olds 6 a.m. to 11 p.m., 17-year-olds 5 a.m. to 1 a.m., unless driving to or from work or with a licensed driver 21 or older | 2026-12-07 | Rule rewritten in all languages (it said 11 PM to 6 AM for everyone under 18) |
| FL | 50 supervised hours, 10 at night; permit held 12 months | same page | 2026-12-07 | Supported (not shown on the page today) |

## Found, not yet fixed

- Manual links: `ilsos.gov/publications/pdf_publications/dsd_a112.pdf` (IL) refuses automated readers, and `dot.state.wy.us/home/driver_license_records/manuals.html` (WY) returned an error. Both need a browser check.
- `onlineTestInfo` says "must be taken in person" for almost every state. Several states now offer an online knowledge test, so every one of these lines needs a check before it is trusted.
- `retakeInfo` says "the next business day" for most states in near-identical words, which suggests it was not taken from each state's rules.

## How to run the rest

One state needs four to six official pages (the manual, the permit page, the teen licensing page, the testing or retest page). For each state: read them, record a row per fact here, fix or remove what the source contradicts, and remove what no official page supports.

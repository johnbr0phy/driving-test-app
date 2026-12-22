# State versions on hold

`colorado.tar.xz` holds the Colorado versions of the cosmetology, nail technician and esthetician exams
(finished: every review passed, rows with their ids in `co-rows.json`) and of the barber exam (source
review not finished, row in `barber-row.json`).

They wait only for www.sos.state.co.us. The Colorado rules site went down on 2026-12-22 (HTTP 500 on
every page under /CCR/), and the source check needs 4 CCR 731-1 to load. When it is back: unpack at the
repo root, add the rows to `lib/stateVariantSpecs.json`, add the state bank modules, rerun the generated
file builders and the checks, then delete this folder.

---
title: C11 — Service log
description: Chronological maintenance history and open TODOs for the C11.
---

Add a new entry at the **top** of the log whenever you touch the hardware or its config in any
lasting way. Keep entries short — a sentence or two. Use `git blame` if you need to know more
than what's written.

## Open items

- [ ] **Backfocus is 10.5mm short.** Current train (with ZWO OAG-L) sums to 135.5mm; Starizona
      HD Coma Corrector wants 146mm. Suspect the 17.5mm figure used for the OAG-L thickness is
      wrong — verify against ZWO's spec sheet or measure directly, then update
      [imaging-train.md](/hardware/c11/imaging-train/).
- [ ] Confirm whether the M48 extensions were intentionally changed from 80mm to 79mm when the
      OAG was swapped, or if that's a measurement artifact.

## Log

<!--
Template for a new entry — copy this block, fill it in, put it above the previous entry:

### YYYY-MM-DD — Initials
What you did / observed. Include measurements if relevant (e.g. "backlash was 400 steps, now 120").
-->

### 2026-08-25 — TSW

Swapped the TSOAG27 off-axis guider for a ZWO OAG-L. M48 extensions also changed from 80mm to
79mm in the same session. Recalculated backfocus totals 135.5mm, but the corrector spec calls
for 146mm — 10.5mm unaccounted for, most likely the OAG-L thickness value. Not yet resolved;
see open items above. Old TSOAG27 train (which correctly summed to 146mm) kept in
[imaging-train.md](/hardware/c11/imaging-train/) for reference.

Page created as part of setting up the docs site. Older service history predating this site
still needs to be backfilled from memory / old notes.

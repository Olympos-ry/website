---
title: C11 — Service log
description: Chronological maintenance history and open TODOs for the C11.
---

Add a new entry at the **top** of the log whenever you touch the hardware or its config in any
lasting way. Keep entries short — a sentence or two. Use `git blame` if you need to know more
than what's written.

## Open items

- [ ] **Backfocus is 11.5mm short.** Current train (with the ZWO OAG, confirmed 16.5mm) sums to
      134.5mm; Starizona HD Coma Corrector wants 146mm. The OAG thickness is no longer a
      suspect — re-check the M48 extension stack (79mm, not itemized) and look for an
      unaccounted-for adapter, then update
      [imaging-train.md](/docs/hardware/c11/imaging-train/).
- [ ] Confirm whether the M48 extensions were intentionally changed from 80mm to 79mm when the
      OAG was swapped, or if that's a measurement artifact.
- [ ] Build a thread map for the imaging train and mount hardware — mix of metric and imperial
      fasteners/adapters with nothing documented on which is which (see
      [overview](/docs/hardware/c11/)).

## Log

### 2026-08-26 — TSW (backfill)

Backfilled housing and software details from the club's public news archive: ScopeDome 2M
housing (donated, moved on-site 2025-07-27, first light 2025-09-24), N.I.N.A. as capture
software, and the dome meridian-flip/declination-axis-length calibration note. See
[overview](/docs/hardware/c11/) and [software](/docs/hardware/c11/software/).

<!--
Template for a new entry — copy this block, fill it in, put it above the previous entry:

### YYYY-MM-DD — Initials
What you did / observed. Include measurements if relevant (e.g. "backlash was 400 steps, now 120").
-->

### 2026-08-26 — TSW

Corrected the OAG entry per Tapio: it's a plain ZWO OAG (not an OAG-L), thickness confirmed
16.5mm. Also confirmed camera (QHY268M) and filter wheel (QHYCFW3) on the
[C11 spec sheet](/docs/hardware/c11/). Recalculated backfocus with the correct OAG thickness:
134.5mm — only 1mm different from the earlier (wrong) figure, so the OAG was never the real
explanation for the shortfall. Still 11.5mm short of the 146mm target; see open items above.

### 2026-08-25 — TSW

Swapped the TSOAG27 off-axis guider for a ZWO OAG. M48 extensions also changed from 80mm to
79mm in the same session. Recalculated backfocus totals 134.5mm (see 2026-08-26 entry above —
the OAG thickness used in this entry's original calculation was wrong), but the corrector spec
calls for 146mm. Not yet resolved; see open items above. Old TSOAG27 train (which correctly
summed to 146mm) kept in [imaging-train.md](/docs/hardware/c11/imaging-train/) for reference.

Page created as part of setting up the docs site. Older service history predating this site
still needs to be backfilled from memory / old notes.

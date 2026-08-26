---
title: C11 — Software
description: What runs the C11 and how it's configured.
---

## Stack

| Layer | Software | Notes |
|---|---|---|
| Capture / sequencing | N.I.N.A. | version _TODO_ |
| Dome control | ScopeDome dome driver (ASCOM or native — *unverified which*), integrated with N.I.N.A. | see [dome sync note](/docs/hardware/c11/#known-quirks) re: declination axis length |
| Mount/focuser/camera driver layer | _TODO — e.g. ASCOM / INDI_ | |
| Plate solving | _TODO — e.g. ASTAP / All Sky Plate Solver_ | index files location: _TODO_ |
| Guiding | _TODO — e.g. PHD2_ | via the ZWO OAG, see [imaging train](/docs/hardware/c11/imaging-train/) |
| Remote access | _TODO — e.g. VNC / RDP / TeamViewer_ | |

## Config file locations

| What | Path |
|---|---|
| Sequence files | _TODO_ |
| Equipment profile | _TODO_ |
| Plate-solve index files | _TODO_ |

A copy of these configs is kept in the `olympos-config-backups` repo — see
[Backups](/docs/general/backups/).

## Startup sequence (software side)

1. _TODO_
2. _TODO_
3. _TODO_

See [Operations](/docs/hardware/c11/operations/) for the full physical + software startup/shutdown
checklist.

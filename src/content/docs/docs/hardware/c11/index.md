---
title: C11 — Overview
description: Spec sheet for the observatory's Celestron 11" SCT.
---

## Spec sheet

| Item | Value |
|---|---|
| Optical tube | Celestron C11 XLT (11" / 279mm SCT) — unverified: assumed XLT based on description, not confirmed against the physical unit's label/serial |
| Aperture | 279.4 mm |
| Focal length (native) | 2800 mm — *unverified: from Celestron/retailer spec sheets, not measured on this unit* |
| Focal ratio (native) | f/10 — *unverified, see above* |
| Mount | Paramount MyT |
| Camera | QHY268M |
| Filter wheel | QHYCFW3 |
| Focuser | _TODO_ |
| Guide camera / OAG | ZWO OAG (basic model, not OAG-L) — thickness 16.5mm |
| Control PC | _TODO_ hostname / location |

Native focal length/ratio are standard Celestron C11 XLT figures ([Celestron](https://www.celestron.com/products/c11-optical-tube-assembly-cge-dovetail), [Agena Astro](https://agenaastro.com/celestron-c11-a-xlt-cge-ota-91036-xlt.html)), not specific to this unit — worth double-checking against the OTA's own label next time someone's at the mount, and updating this note once confirmed.

## Status

Currently the only fully remote-controllable instrument at the observatory.

## Housing — ScopeDome 2M

The C11 sits inside a **ScopeDome 2M**: a commercially made dome, 2m diameter, ~2.5m tall,
~250kg, rated for OTAs up to 12" SCT. It was donated to the club, picked up from Luhalahti and
moved to the observation site on 2025-07-27, and installed with its concrete pillar base shortly
after. First light through the C11 was 2025-09-24.

Dome and OTA are always serviced together in practice (the same visit that touches the imaging
train also tends to touch dome rotation/sync), so they share this page and one
[service log](/docs/hardware/c11/service-log/) rather than being split into separate pages.

![ScopeDome 2M (red) next to the AZT-8 dome under construction, seen from the finished observation platform](/images/blog/20250906_havaintotasanne_valmis.jpg)

*Placeholder photo — from the 2025-09-06 construction update. Replace with a current photo once
available.*

## Known quirks

- Dome auto-rotation (dome following the OTA, including across a meridian flip) depends on the
  declination axis length being set correctly in the dome-sync geometry settings — on a German
  equatorial mount this determines where the OTA actually sits relative to the dome's center,
  and getting it wrong causes the dome to track noticeably worse. Confirmed working correctly as
  of 2026-08.
- The imaging train and mount hardware use a mix of **metric and imperial threads** — no map of
  which fastener/adapter is which exists yet, so don't assume and don't force a fit. Bring both
  metric and imperial hex/Allen keys when working on this setup. Building a proper thread map is
  an open item — see [service log](/docs/hardware/c11/service-log/).
- _TODO — anything else that regularly bites people, e.g. "focuser sticks below -5°C"._

See also: [imaging train](/docs/hardware/c11/imaging-train/), [software](/docs/hardware/c11/software/),
[operations](/docs/hardware/c11/operations/), [service log](/docs/hardware/c11/service-log/).

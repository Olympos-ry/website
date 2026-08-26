---
title: Hardware overview
description: Instruments at the Olympos observatory.
---

Instruments and site equipment documented here:

- [C11](/docs/hardware/c11/) — Celestron 11" SCT, remote-controlled, currently the only fully
  operational imaging setup.
- [AZT-8 (700mm)](/docs/hardware/azt8/) — the "big boy", 700mm aperture, being brought back into
  service.
- [Allsky camera](/docs/hardware/allsky/) — Raspberry Pi 5 + IMX477, publishing to
  [olymposry.com/allsky](https://www.olymposry.com/allsky/).
- [SQM meter](/docs/hardware/sqm-meter/) — Black Sky Meter Pro, feeding sky-brightness readings
  into Home Assistant.
- [Home Assistant](/docs/hardware/home-assistant/) — controls power switches and some
  remote-controlled lights on site.
- [Weather station](/docs/hardware/weather-station/) — WeatherXM, feeding Home Assistant.
- [Observation platform](/docs/hardware/observation-platform/) — shared/member-use equipment
  (Meade LXD-75 mount, Coronado PST solar scope).

More instruments will get their own section as they come online. For a telescope, copy the C11
folder structure (`index.md`, `imaging-train.md`, `software.md`, `operations.md`,
`service-log.md`). For simpler standalone equipment (cameras, sensors), the lighter
`index.md` + `service-log.md` pair used by the allsky camera and SQM meter is enough —
`imaging-train.md` only makes sense for something with an actual optical train.

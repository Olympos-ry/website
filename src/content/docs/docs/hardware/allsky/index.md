---
title: Allsky camera — Overview
description: Spec sheet and software for the observatory's all-sky camera.
---

## Spec sheet

| Item | Value |
|---|---|
| Compute | Raspberry Pi 5 |
| Sensor | Sony IMX477, IR-cut filter removed |
| Software | [indi-allsky](https://github.com/aaronwmorris/indi-allsky) |
| Location | Roof of the service building, near the WiFi antennas |
| Public output | [olymposry.com/allsky](https://www.olymposry.com/allsky/) |

## Status

Operational — capturing continuously and publishing to the public site.

![Latest star trail from the allsky camera](https://www.olymposry.com/allsky/latest_startrail.jpg)

*Live image, hotlinked from [olymposry.com/allsky](https://www.olymposry.com/allsky/) — always
current, no local copy to keep in sync.*

## Software

Runs [indi-allsky](https://github.com/aaronwmorris/indi-allsky) on the Pi 5. The IR-cut filter
has been physically removed from the IMX477 module, which affects color balance/calibration
settings in indi-allsky — worth noting if anyone re-images the SD card or sets up a second unit
and wonders why colors look off compared to a stock module.

_TODO — indi-allsky config file location, upload mechanism to the public site (cron? built-in
FTP/S3 upload in indi-allsky?), and any custom day/night threshold or exposure settings tuned
for this location._

## Known quirks

- Because the IR-cut filter has been removed, the day/night mode transition in indi-allsky
  produces a handful of strange-looking frames during the switchover (exposure/color balance
  briefly out of whack). Needs further tuning of the day/night transition settings to smooth
  this out — not yet resolved.

See also: [service log](/docs/hardware/allsky/service-log/).

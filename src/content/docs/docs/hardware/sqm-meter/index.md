---
title: SQM meter — Overview
description: Spec sheet and integration for the observatory's sky quality meter.
---

## Spec sheet

| Item | Value |
|---|---|
| Model | Black Sky Meter Pro |
| Location | Roof of the service building, near the WiFi antennas / allsky camera |
| Integration | Home Assistant, via a self-written reader script |
| Reader repo | [github.com/Olympos-ry/bsm_reader](https://github.com/Olympos-ry/bsm_reader) (private) |

## Status

Operational, feeding SQM (sky brightness) readings into Home Assistant.

## Software / integration

The `bsm_reader` script (private repo, linked above) reads the meter and pushes readings into
Home Assistant. See that repo for the actual reader code, install steps, and any Home Assistant
entity/sensor configuration.

_TODO — which host runs the reader script (a dedicated Pi? the same box as something else?),
how often it polls, and the Home Assistant entity name(s) it feeds._

## Known quirks

- _TODO_

See also: [service log](/docs/hardware/sqm-meter/service-log/).

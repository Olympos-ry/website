---
title: Home Assistant — Overview
description: Spec sheet and integrations for the observatory's Home Assistant instance.
---

## Spec sheet

| Item | Value |
|---|---|
| Role | Controls power switches and remote-controlled lights on site; also receives sensor data (see [SQM meter](/docs/hardware/sqm-meter/)) |
| Remote access | Via Tailscale only — see [Network overview](/docs/general/network/) |
| Host | _TODO_ (which machine runs Home Assistant) |

## Status

Operational.

## Integrations

- **Power switches** — multiple switches controllable from Home Assistant. _TODO — which
  circuits/devices each switch controls, and the entity names._
- **Lights** — remote control of some on-site lighting. _TODO — which lights, entity names._
- **SQM meter** — receives sky-brightness readings via the private
  [bsm_reader](https://github.com/Olympos-ry/bsm_reader) script. See the
  [SQM meter page](/docs/hardware/sqm-meter/) for details.
- **Weather station** — receives readings from the on-site
  [WeatherXM station](/docs/hardware/weather-station/) (configured 2026-03-29).

## Known quirks

- _TODO_

See also: [service log](/docs/hardware/home-assistant/service-log/).

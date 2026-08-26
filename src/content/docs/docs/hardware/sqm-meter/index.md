---
title: SQM-mittari — Yleiskatsaus
description: Havaintokeskuksen taivaan kirkkautta mittaavan laitteen tekniset tiedot ja integraatio.
---

## Tekniset tiedot

| Osa | Arvo |
|---|---|
| Malli | Black Sky Meter Pro |
| Sijainti | Huoltorakennuksen katolla, WiFi-antennien/allsky-kameran lähellä |
| Integraatio | Home Assistant, itse kirjoitetun lukijaskriptin kautta |
| Lukijan repo | [github.com/Olympos-ry/bsm_reader](https://github.com/Olympos-ry/bsm_reader) (yksityinen) |

## Tila

Toiminnassa, syöttää SQM-lukemat (taivaan kirkkaus) Home Assistantiin.

## Ohjelmisto / integraatio

`bsm_reader`-skripti (yksityinen repo, linkki yllä) lukee mittaria ja lähettää lukemat Home
Assistantiin. Katso repo itse lukijan koodia, asennusohjeita ja Home Assistantin
entiteetti-/sensorikonfiguraatiota varten.

_TODO — millä koneella lukijaskripti pyörii (oma Pi? sama kone kuin jokin muu?), kuinka usein
se kysyy lukemia, ja mitä Home Assistant -entiteettinimeä/-nimiä se syöttää._

## Tunnetut kummallisuudet

- _TODO_

Katso myös: [huoltoloki](/docs/hardware/sqm-meter/service-log/).

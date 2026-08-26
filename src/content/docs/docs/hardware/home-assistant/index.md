---
title: Home Assistant — Yleiskatsaus
description: Havaintokeskuksen Home Assistant -asennuksen tekniset tiedot ja integraatiot.
---

## Tekniset tiedot

| Osa | Arvo |
|---|---|
| Rooli | Ohjaa virtakytkimiä ja etäohjattavia valoja tontilla; vastaanottaa myös anturidataa (katso [SQM-mittari](/docs/hardware/sqm-meter/)) |
| Etäkäyttö | Vain Tailscalen kautta — katso [Verkon yleiskuva](/docs/general/network/) |
| Isäntäkone | _TODO_ (millä koneella Home Assistant pyörii) |

## Tila

Toiminnassa.

## Integraatiot

- **Virtakytkimet** — useita kytkimiä ohjattavissa Home Assistantista. _TODO — mitä
  piiriä/laitetta kukin kytkin ohjaa, ja entiteettinimet._
- **Valot** — joidenkin tontin valojen etäohjaus. _TODO — mitkä valot, entiteettinimet._
- **SQM-mittari** — vastaanottaa taivaan kirkkauslukemat yksityisen
  [bsm_reader](https://github.com/Olympos-ry/bsm_reader)-skriptin kautta. Katso
  [SQM-mittarin sivu](/docs/hardware/sqm-meter/) tarkemmin.
- **Sääasema** — vastaanottaa lukemat tontin
  [WeatherXM-sääasemalta](/docs/hardware/weather-station/) (konfiguroitu 29.3.2026).

## Tunnetut kummallisuudet

- _TODO_

Katso myös: [huoltoloki](/docs/hardware/home-assistant/service-log/).

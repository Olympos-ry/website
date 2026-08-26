---
title: Laitteiston yleiskatsaus
description: Olympoksen havaintokeskuksen laitteet.
---

Tänne dokumentoidut laitteet ja muu havaintokeskuksen kalusto:

- [C11](/docs/hardware/c11/) — Celestron 11" SCT, etäohjattava, tällä hetkellä ainoa täysin
  toimintavalmis kuvausvälineistö.
- [AZT-8 (700mm)](/docs/hardware/azt8/) — "isoveli", 700mm aperture, palautetaan käyttöön.
- [Allsky-kamera](/docs/hardware/allsky/) — Raspberry Pi 5 + IMX477, julkaisee osoitteeseen
  [olymposry.com/allsky](https://www.olymposry.com/allsky/).
- [SQM-mittari](/docs/hardware/sqm-meter/) — Black Sky Meter Pro, syöttää taivaan
  kirkkauslukemat Home Assistantiin.
- [Home Assistant](/docs/hardware/home-assistant/) — ohjaa virtakytkimiä ja joitakin
  etäohjattavia valoja tontilla.
- [Sääasema](/docs/hardware/weather-station/) — WeatherXM, syöttää tiedot Home Assistantiin.
- [Havaintotasanne](/docs/hardware/observation-platform/) — jäsenten yhteiskäyttöinen kalusto
  (Meade LXD-75 -jalusta, Coronado PST -aurinkoteleskooppi).

Uudet laitteet saavat oman osionsa sitä mukaa kun ne otetaan käyttöön. Kaukoputkelle kopioi C11:n
kansiorakenne (`index.md`, `imaging-train.md`, `software.md`, `operations.md`,
`service-log.md`). Yksinkertaisemmalle, itsenäiselle laitteelle (kamerat, anturit) riittää
kevyempi `index.md` + `service-log.md` -pari, jota allsky-kamera ja SQM-mittari käyttävät —
`imaging-train.md` on järkevä vain laitteelle, jolla on oikea optinen kuvausjuna.

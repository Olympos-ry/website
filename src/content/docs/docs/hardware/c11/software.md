---
title: C11 — Ohjelmistot
description: Millä ohjelmistoilla C11:ää ohjataan ja miten se on konfiguroitu.
---

## Ohjelmistopino

| Kerros | Ohjelmisto | Huomiot |
|---|---|---|
| Kuvaus / sekvensointi | N.I.N.A. | versio _TODO_ |
| Kupolin ohjaus | ScopeDomen kupoliajuri (ASCOM vai natiivi — *vahvistamaton kumpi*), integroitu N.I.N.A.:aan | katso [kupolin synkronointihuomio](/docs/hardware/c11/#tunnetut-kummallisuudet), koskien deklinaatioakselin pituutta |
| Jalustan/tarkentimen/kameran ajurikerros | _TODO — esim. ASCOM / INDI_ | |
| Plate solving | _TODO — esim. ASTAP / All Sky Plate Solver_ | indeksitiedostojen sijainti: _TODO_ |
| Ohjaustähtiseuranta | _TODO — esim. PHD2_ | ZWO OAG:n kautta, katso [kuvausjuna](/docs/hardware/c11/imaging-train/) |
| Etäkäyttö | _TODO — esim. VNC / RDP / TeamViewer_ | |

## Konfiguraatiotiedostojen sijainnit

| Mikä | Polku |
|---|---|
| Sekvenssitiedostot | _TODO_ |
| Laitteistoprofiili | _TODO_ |
| Plate-solve-indeksitiedostot | _TODO_ |

Kopio näistä konfiguraatioista säilytetään `olympos-config-backups`-repossa — katso
[Varmuuskopiot](/docs/general/backups/).

## Käynnistysjärjestys (ohjelmistopuoli)

1. _TODO_
2. _TODO_
3. _TODO_

Katso [Käyttö](/docs/hardware/c11/operations/) täydellinen fyysinen + ohjelmistopuolen
käynnistys-/sammutuslista.

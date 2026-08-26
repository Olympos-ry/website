---
title: C11 — Yleiskatsaus
description: Havaintokeskuksen Celestron 11" SCT:n tekniset tiedot.
---

## Tekniset tiedot

| Osa | Arvo |
|---|---|
| Putki | Celestron C11 XLT (11" / 279mm SCT) — vahvistamaton: XLT oletettu kuvauksen perusteella, ei varmistettu laitteen omasta merkinnästä/sarjanumerosta |
| Aukko | 279,4 mm |
| Polttoväli (natiivi) | 2800 mm — *vahvistamaton: Celestronin/jälleenmyyjän tekniset tiedot, ei mitattu tästä yksilöstä* |
| Aukkosuhde (natiivi) | f/10 — *vahvistamaton, katso yllä* |
| Jalusta | Paramount MyT |
| Kamera | QHY268M |
| Suodinpyörä | QHYCFW3 |
| Tarkennin | _TODO_ |
| Ohjaustähtikamera / OAG | ZWO OAG (perusmalli, ei OAG-L) — paksuus 16,5mm |
| Ohjaus-PC | _TODO_ konenimi / sijainti |

Natiivi polttoväli/aukkosuhde ovat Celestron C11 XLT:n vakioarvot ([Celestron](https://www.celestron.com/products/c11-optical-tube-assembly-cge-dovetail), [Agena Astro](https://agenaastro.com/celestron-c11-a-xlt-cge-ota-91036-xlt.html)), ei tälle yksilölle mitattuja — kannattaa tarkistaa putken omasta merkinnästä seuraavan kerran kun joku on jalustalla, ja päivittää tämä huomautus kun vahvistettu.

## Tila

Tällä hetkellä ainoa täysin etäohjattava laite havaintokeskuksella.

## Kupoli — ScopeDome 2M

C11 sijaitsee **ScopeDome 2M** -kupolissa: kaupallisesti valmistettu kupoli, halkaisija 2m,
korkeus ~2,5m, paino ~250kg, mitoitettu putkille aina 12" SCT:hen asti. Se saatiin yhdistykselle
lahjoituksena, noudettiin Luhalahdesta ja siirrettiin havaintopaikalle 27.7.2025, ja asennettiin
betoniseen pilariperustukseen pian sen jälkeen. Ensivalo C11:llä oli 24.9.2025.

Kupolia ja putkea huolletaan käytännössä aina yhdessä (sama käynti, jolla säädetään kuvausjunaa,
koskee usein myös kupolin pyöritystä/synkronointia), joten ne jakavat tämän sivun ja yhden
[huoltolokin](/docs/hardware/c11/service-log/) sen sijaan että niillä olisi erilliset sivut.

![ScopeDome 2M (punainen) AZT-8:n rakenteilla olevan kupolin vieressä, kuvattu valmiilta havaintotasanteelta](/images/blog/20250906_havaintotasanne_valmis.jpg)

*Väliaikainen kuva — 6.9.2025 rakennuspäivityksestä. Vaihdetaan ajantasaiseen kuvaan kun
sellainen on saatavilla.*

## Tunnetut kummallisuudet

- Kupolin automaattinen pyöritys (kupoli seuraa putkea, myös meridiaaniflipin yli) riippuu siitä,
  että deklinaatioakselin pituus on asetettu oikein kupolin synkronoinnin geometria-asetuksissa —
  saksalaisella ekvatoriaalijalustalla tämä määrittää, missä putki todellisuudessa sijaitsee
  suhteessa kupolin keskipisteeseen, ja väärä arvo saa kupolin seuraamaan selvästi huonommin.
  Vahvistettu toimivaksi 8/2026.
- Kuvausjunassa ja jalustan kiinnityksissä on sekaisin **metrisiä ja tuumakierteitä** — mitään
  karttaa siitä, mikä kiinnitin/adapteri on kumpaakin, ei vielä ole, joten älä oleta äläkä
  väännä väkisin. Ota mukaan sekä metriset että tuuma-avaimet kun työskentelet tämän kokoonpanon
  kanssa. Kunnollisen kierrekartan tekeminen on avoin tehtävä — katso
  [huoltoloki](/docs/hardware/c11/service-log/).
- _TODO — mikä tahansa muu, mikä säännöllisesti yllättää, esim. "tarkennin jumittaa alle -5°C"._

Katso myös: [kuvausjuna](/docs/hardware/c11/imaging-train/), [ohjelmistot](/docs/hardware/c11/software/),
[käyttö](/docs/hardware/c11/operations/), [huoltoloki](/docs/hardware/c11/service-log/).

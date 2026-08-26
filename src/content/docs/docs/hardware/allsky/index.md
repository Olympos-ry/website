---
title: Allsky-kamera — Yleiskatsaus
description: Havaintokeskuksen allsky-kameran tekniset tiedot ja ohjelmisto.
---

## Tekniset tiedot

| Osa | Arvo |
|---|---|
| Laskenta | Raspberry Pi 5 |
| Anturi | Sony IMX477, IR-suodin poistettu |
| Ohjelmisto | [indi-allsky](https://github.com/aaronwmorris/indi-allsky) |
| Sijainti | Huoltorakennuksen katolla, WiFi-antennien lähellä |
| Julkinen tuloste | [olymposry.com/allsky](https://www.olymposry.com/allsky/) |

## Tila

Toiminnassa — kuvaa jatkuvasti ja julkaisee julkiselle sivustolle.

![Uusin tähtiratakuva allsky-kameralta](https://www.olymposry.com/allsky/latest_startrail.jpg)

*Reaaliaikainen kuva, haettu suoraan osoitteesta [olymposry.com/allsky](https://www.olymposry.com/allsky/)
— aina ajantasainen, ei paikallista kopiota pidettäväksi synkronissa.*

## Ohjelmisto

Käyttää [indi-allskyä](https://github.com/aaronwmorris/indi-allsky) Pi 5:llä. IR-suodin on
fyysisesti poistettu IMX477-moduulista, mikä vaikuttaa indi-allskyn väritasapaino-/
kalibrointiasetuksiin — hyvä tietää jos joku uudelleenasentaa SD-kortin tai rakentaa toisen
yksikön ja ihmettelee miksi värit näyttävät erilaisilta kuin vakiomoduulissa.

_TODO — indi-allskyn konfiguraatiotiedoston sijainti, latausmekanismi julkiselle sivustolle
(cron? indi-allskyn sisäänrakennettu FTP/S3-lataus?), sekä mahdolliset räätälöidyt
päivä/yö-kynnysarvot tai valotusasetukset tälle sijainnille._

## Tunnetut kummallisuudet

- Koska IR-suodin on poistettu, päivä/yö-tilan vaihto indi-allskyssä tuottaa muutaman
  oudonnäköisen kuvan siirtymän aikana (valotus/väritasapaino hetkellisesti sekaisin). Vaatii
  lisää säätöä päivä/yö-siirtymän asetuksiin tasoittaakseen tämän — ei vielä ratkaistu.

Katso myös: [huoltoloki](/docs/hardware/allsky/service-log/).

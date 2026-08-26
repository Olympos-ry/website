---
title: C11 — Huoltoloki
description: C11:n huoltohistoria ja avoimet tehtävät aikajärjestyksessä.
---

Lisää uusi merkintä lokin **yläreunaan** aina kun kosket laitteistoon tai sen asetuksiin
pysyvästi. Pidä merkinnät lyhyinä — lause tai pari. Käytä `git blame`-komentoa jos tarvitset
enemmän tietoa kuin mitä on kirjoitettu.

## Avoimet tehtävät

- [ ] **Backfocus on 11,5mm liian lyhyt.** Nykyinen kuvausjuna (ZWO OAG, vahvistettu 16,5mm)
      summautuu 134,5mm:iin; Starizona HD Coma Corrector vaatii 146mm. OAG:n paksuus ei ole
      enää epäilty syy — tarkista uudelleen M48-jatkopalojen pino (79mm, ei eritelty) ja etsi
      huomioimatonta adapteria, päivitä sitten
      [kuvausjuna](/docs/hardware/c11/imaging-train/).
- [ ] Vahvista, muutettiinko M48-jatkopalat tarkoituksella 80mm:stä 79mm:iin OAG:n vaihdon
      yhteydessä, vai onko kyse mittausvirheestä.
- [ ] Tee kierrekartta kuvausjunalle ja jalustan kiinnityksille — sekaisin metrisiä ja
      tuumakierteitä, eikä mitään dokumentaatiota siitä kumpaa mikäkin on (katso
      [yleiskatsaus](/docs/hardware/c11/)).

## Loki

### 26.8.2026 — TSW (jälkikäteen täydennetty)

Täydennettiin kupoli- ja ohjelmistotiedot yhdistyksen julkisesta uutisarkistosta: ScopeDome 2M
-kupoli (lahjoitettu, siirretty paikalle 27.7.2025, ensivalo 24.9.2025), N.I.N.A. kuvausohjelmana,
sekä kupolin meridiaaniflipin/deklinaatioakselin pituuden kalibrointihuomio. Katso
[yleiskatsaus](/docs/hardware/c11/) ja [ohjelmistot](/docs/hardware/c11/software/).

<!--
Malli uudelle merkinnälle — kopioi tämä lohko, täytä se, laita edellisen merkinnän yläpuolelle:

### VVVV-KK-PP — Nimikirjaimet
Mitä teit / havaitsit. Sisällytä mittaukset jos oleellista (esim. "välys oli 400 askelta, nyt 120").
-->

### 26.8.2026 — TSW

Korjattiin OAG-merkintä Tapion mukaan: kyseessä on tavallinen ZWO OAG (ei OAG-L), paksuus
vahvistettu 16,5mm. Vahvistettiin myös kamera (QHY268M) ja suodinpyörä (QHYCFW3)
[C11:n tiedoissa](/docs/hardware/c11/). Laskettiin backfocus uudelleen oikealla OAG-paksuudella:
134,5mm — vain 1mm erilainen kuin aiempi (väärä) luku, joten OAG ei koskaan ollut todellinen
selitys vajaukselle. Yhä 11,5mm vajaa 146mm:n tavoitteesta; katso avoimet tehtävät yllä.

### 25.8.2026 — TSW

Vaihdettiin TSOAG27-ohjaustähtikamera ZWO OAG:iin. M48-jatkopalat muuttuivat samalla 80mm:stä
79mm:iin. Laskettiin backfocus uudelleen, summa 134,5mm (katso 26.8.2026 merkintä yllä — tämän
merkinnän alkuperäisessä laskussa käytetty OAG-paksuus oli väärä), mutta korjaimen
spesifikaatio vaatii 146mm. Ei vielä ratkaistu; katso avoimet tehtävät yllä. Vanha TSOAG27-juna
(joka summautui oikein 146mm:iin) säilytetty [kuvausjunassa](/docs/hardware/c11/imaging-train/)
viitteeksi.

Sivu luotu osana dokumentaatiosivuston perustamista. Tätä sivustoa edeltävä vanhempi
huoltohistoria pitää vielä täydentää muistin/vanhojen muistiinpanojen perusteella.

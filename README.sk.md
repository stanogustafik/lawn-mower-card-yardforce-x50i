<p align="center">
  <img src="assets/icon.png" width="128" alt="Zapny Yardforce Mower Card">
</p>

<h1 align="center">Zapny Yardforce Mower Card</h1>

<p align="center">
  <a href="https://github.com/zapny-ha/zapny-yardforce-mower-card/blob/main/README.md">English</a> · Slovensky · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <img src="https://img.shields.io/github/v/release/zapny-ha/zapny-yardforce-mower-card" alt="Release">
</p>

---

**Zapny Yardforce Mower Card** je karta na dashboard [Home Assistantu][home-assistant] s animovanou
kosačkou Yard Force a ovládaním integrácie [Zapny Yardforce][integration]. Je súčasťou rodiny
[Zapny](https://zapny.eu): malé, spoľahlivé doplnky pre Home Assistant.

Vychádza z karty [cociweb/lawn-mower-card][upstream] 1.6.1 (MIT).

<img src="assets/card.png" alt="Karta vo svetlej a tmavej téme" width="600">

## Kosačky

<img src="assets/models.png" alt="Šesť kosačiek, farebných a čiernobielych" width="700">

Karta kreslí modely X50i, X60i, X80i, X100i, AMIRO 350i a AMIRO 400i, farebne alebo
čiernobielo. Model preberá z integrácie (0.7.0 alebo novšej). Iný vyberieš v editore karty.
Mení sa tým iba kresba. Modely X majú spoločné telo a oba modely AMIRO tiež, líšia sa
nápisom.

## Čo zobrazuje

- Kosačku zhora. Kosí, ide po kábli domov, nabíja sa v stanici, stojí, hlási poruchu alebo
  zosivie, keď je nedostupná.
- Tlačidlá na štart, pauzu a návrat do stanice.
- Nastavenia, ktoré ponúka integrácia: rozvrh kosenia s najbližším štartom, kosenie po
  krajoch a šírka okraja, ultrazvukový senzor a jeho vzdialenosť, dažďový senzor a
  oneskorenie po daždi, synchronizácia hodín.

Entity si karta nájde sama, aj keď ich premenuješ. Čo tvoja kosačka nemá, vynechá.
Nastavenia potrebujú integráciu 0.4.0 alebo novšiu, šírka okraja 0.5.0. Samotný rozvrh
upravíš v paneli alebo v karte rozvrhu z integrácie.

## Inštalácia cez Marketplace

1. Otvor **Nastavenia → Marketplace**, vyber **Pridať z odkazu** a vlož
   `https://github.com/zapny-ha/zapny-yardforce-mower-card`.
2. Nainštaluj **Zapny Yardforce Mower Card** a obnov stránku.
3. V úprave dashboardu zvoľ **Pridať kartu** a vyhľadaj **Zapny Yardforce Mower Card**.

V Home Assistante 2026.10 a staršom pridaj ten istý odkaz v HACS cez **Vlastné repozitáre**, typ
**Dashboard**.

**Aktualizácia z verzie 0.4.0 alebo staršej:** karta má od verzie 0.5.0 nový názov aj súbor.

1. Aktualizuj kartu v Marketplace a obnov stránku.
2. V **Nastavenia → Dashboardy → Zdroje** nechaj položku, ktorá končí na
   `zapny-yardforce-mower-card.js`, a zmaž položky, ktoré
   končia na `lawn-mower-card-yardforce-x50i.js`.
3. V dashboarde zmeň `type: custom:lawn-mower-card-yardforce-x50i` na
   `type: custom:zapny-yardforce-mower-card`. Ostatné možnosti ostávajú.

## Konfigurácia

Väčšina možností je vo vizuálnom editore. V YAML:

```yaml
type: custom:zapny-yardforce-mower-card
entity: lawn_mower.yard_force_x50i
```

| Voľba                | Popis                                                                                              | Predvolené  |
| -------------------- | -------------------------------------------------------------------------------------------------- | ----------- |
| `entity`             | Entita `lawn_mower`.                                                                               | **povinné** |
| `show_settings`      | Zobraziť nastavenia kosačky.                                                                       | `true`      |
| `settings_collapsed` | Nastavenia zbaliť, kým ich neotvoríš.                                                              | `false`     |
| `compact_view`       | Malá kosačka v jednom riadku so stavom.                                                            | `false`     |
| `animated`           | Pohyb kosačky. Systémové obmedzenie pohybu má prednosť.                                            | `true`      |
| `model`              | `x50i`, `x60i`, `x80i`, `x100i`, `amiro_350i` alebo `amiro_400i`. `auto` ho preberie z integrácie. | `auto`      |
| `drawing`            | `color` (farebná) alebo `black_white` (čiernobiela).                                               | `color`     |
| `image`              | Cesta k vlastnému obrázku namiesto kosačky. Nehýbe sa.                                             |             |
| `battery`            | Senzor batérie, ak nie je na zariadení kosačky.                                                    | nájde sa    |
| `temperature`        | Senzor teploty.                                                                                    |             |
| `humidity`           | Senzor vlhkosti.                                                                                   |             |
| `map`                | Kamera alebo obrázok namiesto kosačky.                                                             |             |
| `map_refresh`        | Sekundy medzi obnoveniami mapy.                                                                    | `5`         |
| `show_name`          | Zobraziť názov.                                                                                    | `true`      |
| `show_status`        | Zobraziť stav.                                                                                     | `true`      |
| `show_toolbar`       | Zobraziť tlačidlá.                                                                                 | `true`      |
| `show_shortcuts`     | Zobraziť skratky.                                                                                  | `true`      |
| `stats`              | Vlastné údaje pre jednotlivé stavy, pozri [`stats`](README.md#stats-object).                       |             |
| `actions`            | Vlastné služby pre tlačidlá, pozri [`actions`](README.md#actions-object).                          |             |
| `shortcuts`          | Ďalšie tlačidlá s vlastnými službami, pozri [`shortcuts`](README.md#shortcuts-object).             |             |

## Farby

Karta preberá farby z témy Home Assistantu a pridáva jantárovú farbu Zapny pre to, čo je
zapnuté. Zmeníš ju v téme:

```yaml
moja-tema:
  zapny-theme-accent: '#4caf50'
```

Fungujú aj doterajšie premenné `--vc-…`, ich zoznam je v časti [Theming](README.md#theming).

## Podpora

- Chyby a nápady: [Issues](https://github.com/zapny-ha/zapny-yardforce-mower-card/issues)
- Pri hlásení uveď verziu Home Assistantu, verziu karty a chyby z konzoly prehliadača.
- Dokumentácia a novinky: [zapny.eu](https://zapny.eu)

## Atribúcia

Karta je odvodená z [cociweb/lawn-mower-card][upstream] (MIT). Pôvodní autori sú uvedení v
časti [Credits](README.md#credits), licencia v [LICENSE.md](LICENSE.md).

---

<sub>Zapny je nezávislý projekt, nie je spojený s Home Assistant, Nabu Casa ani Yard Force.</sub>

[home-assistant]: https://www.home-assistant.io/
[integration]: https://github.com/zapny-ha/zapny-yardforce
[upstream]: https://github.com/cociweb/lawn-mower-card

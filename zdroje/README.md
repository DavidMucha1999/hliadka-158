# Zdroje – Hliadka 158

Hra je jedna stránka `Hliadka 158.html` (v repozitári `index.html`). Skladá sa zo zdrojových súborov v priečinku `src/`.

## Zostavenie hry

```
sh postav.sh
```

`postav.py` vezme šablónu `src/hra.html`, na miesta `@@css:súbor@@` vloží štýly zo `src/css/` a na miesto `@@js@@` vloží všetky skripty zo `src/js/` v poradí podľa čísla v názve. `syntax.py` potom skontroluje syntax výsledného skriptu (ak je nainštalovaný Node.js).

Stavba nič neprepisuje ani nezáplatuje – výsledok je presne spojenie zdrojových súborov. Úpravy hry sa robia priamo v súboroch v `src/`.

## Obsah

| Súbor | Čo obsahuje |
|---|---|
| `src/hra.html` | Šablóna stránky: hlavička, kostra tela, miesta na vloženie štýlov a skriptu |
| `src/css/` | Štýly; číslo v názve určuje poradie na stránke |
| `src/js/` | Skript hry rozdelený na časti; číslo v názve určuje poradie |
| `postav.sh`, `postav.py` | Zostavenie hry |
| `syntax.py` | Kontrola syntaxe zostavenej hry |
| `zverejni.sh` | Skopíruje hru a zdroje do priečinka `github` a nahrá ich na GitHub |

## Skript hry (`src/js/`)

Celý skript je jedna uzavretá funkcia, časti na seba nadväzujú a nedajú sa spúšťať samostatne. Poradie súborov je záväzné.

| Súbory | Oblasť |
|---|---|
| `01` – `03` | Základ: ukladanie, údaje, kreslenie v 2D, policajt a osoby, menu, hliadka a naháňačka v 2D |
| `04` – `05` | 3D grafika: vozidlá, svet, kreslenie scény |
| `06` – `13` | Druhy služby: kontrola, hranica, príbeh, mesto, kriminálka, dispečing, dav, voda, akadémia, výsledky, kariéra, domov a základňa |
| `14` – `22` | Letecký režim: let, kabína, svet, premávka, mapa, posádka, grafika, operácie, počasie, noc |
| `23` | Voda a dispečing (druhá verzia), spustenie hry |
| `24` – `33` | Doplnky leteckého režimu, hlas a zvuky |
| `34` – `41` | Cestná kontrola: otázky a záznam, stanovište a radar, akcie a posila, vyhodnotenie, 3D scéna, prehľadnosť, pomoc, pohľad do auta |
| `42` | Šípka nad unikajúcim vozidlom pri naháňačke |
| `43` | Hliadka za volantom: jazda po mape, premávka, chodci, parkovanie, priestupky |
| `44` – `45` | Obrazovka „O hre“, vzhľad hlavnej obrazovky |
| `46` | Vozidlá: generátor karosérií, kolesá, svetlá, lak, interiér, správanie premávky |
| `47` | Spustenie po načítaní |

## Stav kódu

Rozdelenie na súbory vzniklo rozrezaním hotovej hry. Kód je historicky vrstvený: mnohé funkcie boli neskôr rozšírené ďalšou vrstvou, ktorá volá tú predchádzajúcu.

Vrstvy sú zapísané ako obyčajné pomenované funkcie: pôvodná verzia sa volá `meno_v1`, ďalšie vrstvy `meno_v2`, `meno_v3` … a posledná nesie pôvodné meno `meno`. Každá vrstva je v súbore tej oblasti, ktorá ju pridala (napríklad vrstvy `endShift` sú rozložené po súboroch podľa toho, čo pri uzávierke zmeny pridávajú).

Zvyšných 76 vrstiev sa ešte skladá za behu prepísaním funkcie (`const x0=meno;meno=function…`). Sú to najmä vrstvy vo vnútri uzavretých modulov s vlastnými premennými (zvuky, počasie, posádka vrtuľníka), vrstvy s vlastným stavom a štart služby, ktorý si nesie pomocné vlastnosti na samotnej funkcii.

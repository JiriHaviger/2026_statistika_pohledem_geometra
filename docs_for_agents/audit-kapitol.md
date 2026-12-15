# Audit kapitol zařazených v knize podle aktuálních pokynů

Stav k 15. 12. 2026, commit `f16d1e1`. Prověřeno 35 zařazených kapitol (`00-matematika`, `01-pravdepodobnost`, `02-popisna-statistika`), `uvod.qmd`
a tři `intro.qmd`. **Drafty v `_drafts/` nejsou zahrnuty.** V knize se nic neměnilo, tohle je jen soupis.

Jak s dokumentem pracovat: u každého bodu je **soubor:řádek**, **co je špatně**, **návrh** a políčko **Rozhodnutí**. Doplňte `ano`, `ne` nebo vlastní text
(případně škrtněte bod), soubor mi vraťte a já schválené body zapracuji. Body označené **(ověřit)** vyšly z automatického prohledání a je třeba je prohlédnout okem
nebo v prohlížeči, než se rozhodne.

Čísla řádků odpovídají stavu k uvedenému commitu a po úpravách se posunou.

## A. Jasné odchylky od pokynů

### A1. Zbytečné `//| echo: false` v buňkách

Pokyny: společné nastavení je v `_metadata.yml`, v buňkách se `//| echo: false` nepíše.
Nalezeno 92 výskytů: `prst-06` (11), `prst-07` (12), `prst-08` (16), `prst-10` (16), `prst-11` (17), `prst-12` (19).

- **Návrh:** smazat všechny řádky `//| echo: false` v těchto šesti souborech. Výstup se tím nezmění.
- **Rozhodnutí:**

### A2. Kapitoly bez osobnosti v okraji

Pokyny: na každé stránce aspoň jedna osobnost s větou v textu, proč tam je.

- `01-pravdepodobnost/prst-10-linearni-kombinace-dvou.qmd`: žádná karta. V textu (řádek 46) je zmíněn [Legendre]{.smallcaps} u nejmenších čtverců.
  - **Návrh:** karta Legendre (`assets/portrety/legendre.jpg` už existuje a používá se v `dskr-05`), nebo Bienayméova identita a jiná osobnost. Legendre je nejjednodušší.
  - **Rozhodnutí:**
- `00-matematika/intro.qmd`: žádná karta (`01` a `02` intro ji mají).
  - **Návrh:** Descartes (`descartes.jpg`, souřadnice) nebo Grassmann (`grassmann.jpg`, vektorový prostor), s větou v úvodu části.
  - **Rozhodnutí:**

### A3. Jména kapitálkami bez roků

Pokyny: `[Jméno (rok–rok)]{.smallcaps}`.

- `prst-01-klasicka-prst.qmd:293`: `[Bernoulli]{.smallcaps}` bez křestního jména a roků. **Návrh:** `[Jakob Bernoulli (1655–1705)]{.smallcaps}` (zkontrolovat, že karta v okraji říká totéž). **(ověřit)**
  - **Rozhodnutí:**
- `dskr-04-tridy-histogram.qmd:65`: `[Herbert Sturges]{.smallcaps}` bez roků. **Návrh:** doplnit roky a ověřit je (výslovně pokyn „data o osobě ověřit, nevymýšlet“); v `assets/portrety/` je jen `sturges-histogram.jpg` (ilustrace). **(ověřit)**
  - **Rozhodnutí:**

### A4. Nadpis a hned callout

Pokyny: po nadpisu vždy text, nikdy hned callout.

- `mat-09-svd-nizka-hodnost.qmd:27`: `## Kolik vrstev stačí` následuje rovnou callout „Jak číst ukázku“.
  - **Návrh:** vložit mezi ně jednu až dvě věty (například o tom, proč se ptáme na počet vrstev: kolik jich stačí na čitelný obrázek).
  - **Rozhodnutí:**

### A5. `uvod.qmd`

Nejde o kapitolu, ale je na ni odkaz z `CLAUDE.md` (barevná konvence a ovládání ukázek) a je to první stránka čtenáře.

- Překlepy: „obastí“ (oblastí), „nkterých“ (některých), „algorimty“ (algoritmy), dvojitá mezera „rigorózní  učebnicí“, „Betterexpleined“ (tuším BetterExplained), „markovovy“ (Markovovy).
- Neuzavřené: „další přibudou později ...“.
- 1. osoba „doporučuji“ vedle zbytku knihy ve vykání a ve 3. osobě („Autor čerpá“). **Návrh:** sjednotit („Autor doporučuje“).
- Chybí `title:` v YAML (nadpis je `#` v textu a `{.unnumbered}`). Může být záměr u úvodní stránky, jen potvrdit.
- **Rozhodnutí:**

## B. Doporučuji ověřit v prohlížeči

### B1. OJS výstupní buňky bez třídy `rez-…`

Pokyny: každé ukázce přidat `//| classes: rez-NNN`, jinak stránka při načtení poskočí. Prohledávání je přibližné, některé buňky mohou být jen pomocné.
Kandidáti (soubor:řádek začátku buňky):

- `prst-01`: 120
- `prst-02`: 137, 280, 517
- `prst-03`: 65, 319, 374
- `prst-04`: 92 (graf), 109 (posuvník `t32`), 157
- `prst-05`: 87, 143 (posuvníky), 148, 276, 322, 356, 360 (posuvníky), 365, 553, 602 (posuvník), 606, 746 (posuvník), 751
- `dskr-09-tvar-sfera.qmd:93`: buňka s `{`, zřejmě ovládání animace
- Tlačítka `volba(...)` v `dskr-01:64`, `dskr-07:88, 150, 233`, `dskr-08:98, 198`, `dskr-09:83` jsou jednořádková, rezervu nevyžadují (`rez-slider-2` je k tomu určen jen u posuvníků).
- **Návrh:** u každé skutečně výstupní buňky doplnit třídu podle výšky (změřit v prohlížeči, například `rez-300`, `rez-slider-2`), pomocné buňky nechat. Můžu to udělat po vašem pokynu s měřením v prohlížeči.
- **Rozhodnutí:**

### B2. Zobrazené vzorce (`$$`)

Pokyny: zobrazený vzorec jen pro definici a hlavní větu, ostatní slovy nebo v „Pro zájemce“.
Kapitoly s nejvíc: `prst-02` (7), `prst-05` (7), `prst-07` (7), pak `prst-04` a `prst-12` (6). Většina jsou definice rozdělení a ta se v kapitolách o typických rozděleních dá obhájit. Zbývá:

- `prst-02-pravidla.qmd`: řádky 496 a 729 jsou **tentýž vzorec** $P(A\cap B)=P(A)P(B)$ (definice nezávislosti, podruhé v kapitole). **Návrh:** druhý výskyt (729) slovně odkázat na první a vzorec vypustit. Dále 733 ($P(A\cap B)=P(A)P(B\mid A)$) je pravidlo, které si čtenář má pamatovat, nechat.
- `prst-05-diskretni.qmd:931, 951`: dva bloky `aligned` (patrně počítané příklady). **Návrh:** zvážit rozbalovací blok nebo odkaz na Excel. **(ověřit)**
- `prst-07-spojita-typicka.qmd:274, 305, 313`: tři bloky `aligned` (výpočty se z-skóry). **Návrh:** zvážit, zda stačí číselný výsledek a obrázek. **(ověřit)**
- **Rozhodnutí:**

### B3. Slabá geometrie v kapitole

Pokyny: každá kapitola má mít odstavec a hlavně obrázek, kde je téma vidět jako délka, úhel, průmět nebo vzdálenost. Prohledávání slov (geometr, vektor, průmět, kolm, úhel, délk) dává velmi málo u:

- `prst-01` (0), `prst-02` (0), `prst-03` (2), `prst-06` (1), `prst-07` (2), `01-pravdepodobnost/intro.qmd` (0).
- To odpovídá položce v `TO_DO.md` („Geometrický odstavec v každé kapitole“). Návrhy by byly samostatná práce, ne oprava:
  - `prst-01`: pravděpodobnosti všech výsledků jako bod na simplexu (stejný obrázek jako v `dskr-01`), nebo délka a plocha (geometrická pravděpodobnost).
  - `prst-02`: jev jako plocha v jednotkovém čtverci; podmíněná pravděpodobnost jako zúžení vesmíru (to už ukázka má, chybí propojení s průmětem).
  - `prst-03`: míry měření a povolené operace jako transformace osy (posun, násobení).
  - `prst-06`: hustota jako vektor v prostoru funkcí (pasivní odkaz na `mat-11`).
  - `prst-07`: z-skór jako souřadnice podél osy v jednotkách směrodatné odchylky; normální rozdělení jako rovina jednotkové délky.
- **Rozhodnutí** (které kapitoly chcete řešit): 

## C. Prošlo bez nálezu

Prohledáno regulárními výrazy v textu mimo kódové buňky. Bez výskytu:

- „ocas“, „zvon“, „zvonovitá křivka“ (platí „chvost“, „normální rozdělení“).
- „čtverec“ jako druhá mocnina: všechny výskyty jsou legitimní (jednotkový čtverec, čtvercová matice, čtverce nad stranami trojúhelníku, „metoda nejmenších čtverců“, „reziduální součet čtverců“ v závorce v `mat-06:48`).
- Tykání (zkus, vidíš, tvůj…), „Jak ovládat ukázku“, nadpis „## Shrnutí“, úroveň nadpisů `###`.
- Odkazy typu „předchozí/následující kapitola“, „jak už víte“, „připomeňme“ (nalezené „z předchozího výpočtu/oddílu“ se týkají oddílů téže kapitoly).
- Desetinné tečky v textu, barvy zapsané hexem v OJS, LaTeX v kvízech, značení střední hodnoty `\mathbb E` a podobně
  (v `prst-08:134` je kurzívní $E_{ij}$ pro očekávané četnosti, což pokyny výslovně povolují).
- Vyvážené `:::`, správné pořadí Otestujte se před Klíčovými poznatky, Klíčové poznatky v `callout-important`, Otestujte se v `.callout-note .otestujte`.
- Každá kapitola s OJS má callout „Jak číst ukázku“ a import `jhrules.js` jen jednou, šířka z `columnWidth`.
- Soubory kapitol mají CRLF, všechny kapitoly mají dlaždicový popis (ve `POPISY` v `dlazdice.py`, ikony jsou).
- Portréty v kartách existují na disku, všechny karty mají řádek zdroje (`Eukleides` v `mat-05` má „Ilustrace“, což je správně, portrét neexistuje).

## D. Co automatika nemůže posoudit (stačí oči autora)

- Zda každá hlavní myšlenka kapitoly má vlastní obrázek (zásada „nejdřív obrázek“), a zda je to vidět při pohledu jen na obrázky.
- Barevná konvence v animacích (akcent jen na jednu věc) a vzhled ve světlém i tmavém režimu.
- Zda Klíčové poznatky nejsou zbytečně plné symbolů.
- Zda příklady nestojí příliš na autech: jediný nález je `prst-02:66` (rodina jede autem na dovolenou, pojišťovna), což na hranici sedí. Vozidla v `dskr` jsou počty vozidel v domácnostech, ne půjčovna.
- Správnost čísel v kvízech a příkladech (pokyny: vždy spočítat v Pythonu). Tady jsem čísla nepřepočítával.

## Pořadí, které doporučuji

1. A1, A2, A3, A4, A5: mechanické, zabere krátce a nemění význam.
2. B1: rezervy výšky, s měřením v prohlížeči.
3. B2: po přečtení autorem.
4. B3: je to obsahová práce, spadá do `TO_DO.md`.

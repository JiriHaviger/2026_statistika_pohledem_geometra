# Konvence pro animace a interaktivní ukázky (OJS)

Platí pro všechny nové i upravované ukázky v knize. Doplňuje obecnou paletu v `docs_for_agents/jhrules/README.md`
(tam je „co je za barvu“, tady „co která barva v knize znamená“). Kdo ukázku píše nebo upravuje, drží se tohoto.

## Význam barev (tokeny z `assets/jhrules.js`, nikdy hex)

| Barva | Token | V ukázce znamená |
|---|---|---|
| modrá | `C.primary` | to, co se pozorovalo nebo nasimulovalo (hody, výběry, četnosti z dat), sledovaný jev |
| světle modrá | `C.primaryLight` | výplně a pásy (jev v obdélníku, pás tolerance) |
| oranžová | `C.accent` | teorie, ke které se pozorování blíží (úsečka PMF, schody CDF, čárka u sloupce), nebo jeden zvýrazněný prvek |
| šedá | `C.contextLight`, `C.context` | kontext: body mimo sledovaný jev, osy, pomocné popisky, „druhá možnost“ pro srovnání |
| tmavý text | `C.text` | texty, výběr (aktivní tlačítko), tmavá čárka teorie, když oranžová znamená něco jiného |
| bordó | `C.warning` | chyba, špatná odpověď |

- Oranžová nejvýše na jeden druh prvku v obrázku. Pokud oranžová už znamená „průnik“ (animace sjednocení), teorie je tmavá čárka a text to říká.
- Skupiny A, B, C: A modrá (`primary`), B světle šedá (`contextLight`), C tmavší šedá (`context`).
- Pokud text kapitoly nebo popisek mluví o barvě, musí odpovídat tomuto kódu. Při nové ukázce, která z konvence vybočuje, to vždy napsat do textu.

## Důležité hodnoty přímo v obrázku

Co z obrázku plyne (vektor, vypočtená míra, výsledné číslo), se **zvýrazní a vypíše přímo v poli ukázky**, ne drobně pod ní nebo jen v textu kapitoly.
Vzor: ukázka s kružnicí v `dskr-08-tvar.qmd`: velký svislý vektor $\mathbf z$ (`vec()`, písmo kolem 26 px, akcentová barva), vedle něj šikmost tučně akcentem
a špičatost běžně, obojí písmem kolem 24 px. Hlavní výsledek akcentem, ostatní tmavým textem (akcent jen na jednu věc).

**Formát (vzor `00-matematika/mat-12-vzdalenost-rozdeleni.qmd`):** obrázek vlevo, vpravo sloupec důležitých čísel, v každé položce malý šedý popisek a pod ním hodnota tučně (20 px, hlavní výsledek 24 až 30 px v barvě akcentu, ostatní běžným textem). Matice a vektory se píšou pomůckami `mat()` a `vec()`. Sloupec má pevnou šířku i výšku, aby stránka neposkakovala. Používá se pomůcka `cisla([{n, v, c, s}], {vyska, sirka})` z `assets/geomtex.js`; šířka grafu se odečte od `width` o šířku sloupce (obvykle `Math.min(width - 310, 460)`), jinak se sloupec zalomí pod obrázek. Čísla se neukládají pod graf.

## Zápis a texty

- **Typografie symbolů** (podrobně v `psani-kapitol.md`): vektory a matice na plátně stojatě tučně (`rich` s předponou `"*"`, nebo `vm("{y}")`), skaláry kurzívou. Bázové vektory $\mathbf b_1,\mathbf b_2$, matice báze $\mathbf B$, koeficienty $c_1,c_2$. V OJS popiscích `{…}` v `cisla()` a `vz()` z `geomtex.js`.

- Vykání, česky. Čárka jako desetinný oddělovač v popiscích (`cz()` pomocí `.toFixed().replace(".", ",")`), v LaTeXu `0{,}5`.
- Obecné jevy velkými písmeny $A$, $B$, $C$. Pravděpodobnost úspěchu $\pi$, počet pokusů $n$, Poisson $\lambda$,
  hypergeometrické: $N$ (soubor), $M$ (úspěchy v souboru), $n$ (výběr). Konkrétní jevy z příkladu (karty) se pojmenují $A$, $B$.
- Pojem se zvýrazní `{.highlight-term}` jen u své definice (jednou v knize), jinde se na něj odkazuje.
- Texty neodkazují na pořadí kapitol ani je nevyjmenovávají (úvod části `intro.qmd` je záměrně obecný).

## Ovládání

- Průběžné pouštění: **Plynule / Pauza**, kroky **+1** (nebo +10), **+100**, vždy **Restart**. Vlastní ovládací prvky přes `animation({buttons: false, controls})`.
- Volba režimu (rozdělení, podmínka, úroveň měření): řada tlačítek `makeButton`, aktivní má obrys `C.text` a tučné písmo. Posuvník jen pro plynulý parametr.
- První kroky pomalu (jednotlivý hod je vidět), pak zrychlit. Po ručním kroku se výsledek ukáže hned.
- **Nespojité funkce** (schodovitá CDF, hustota rovnoměrného nebo exponenciálního rozdělení) se kreslí jako samostatné úsečky bez svislých spojnic. V bodě skoku je **plné kolečko** tam, kde funkce má hodnotu, a **prázdné kolečko** tam, kde ji nemá (jen limita z druhé strany). CDF je spojitá zprava (plné vlevo na začátku schodu, prázdné vpravo na konci). U hustoty mají krajní body nosiče plnou hodnotu (rovnoměrné $a\le x\le b$, exponenciální $x \geq 0$). Vzory: `schody32` v kapitole o diskrétní veličině a `pdfPieces5` v kapitole o spojité veličině.
- Osy histogramů pevné (měřítko se nesmí měnit s přibývajícími daty) a s hodnotami (aspoň 0 a maximum). Teorie je vždy na stejném místě.

## Vyprávěcí animace po scénách (geometrický pohled)

Pro výklad principu krok za krokem (vektory, úhly, průměty, Pythagorova věta) slouží přehrávač scén `assets/scenes.js`: plátno 960 × 540, každá scéna má titulek,
jednovětý popisek a svůj čas, ovládání je **Zpět / Pauza / Další** a tečky pro přeskok. Barvy bere z palety knihy (modrá a šedá, akcent jen na jednu klíčovou veličinu),
animace se přehrává jen tehdy, když je vidět, a po přepnutí režimu se stránka znovu načte jako u ostatních ukázek.

- Scény se píšou jako funkce `draw(kit, scene, t, P)` v modulech `assets/scene-*.js` (vzory: `scene-anova.js`, `scene-geom.js`). `kit` má pomůcky `text`, `rich` (indexy `_x`, rovný text `~x`), `arrow`, `poly`, `arc`, `rightAngle`;
  `project3` dělá 3D projekci s otáčením pohledu; `P(k, a, b)` je plynulý náběh v úseku scény.
- V kapitole: jedna OJS buňka s importem a druhá `scenePlayer({scenes, draw, invalidation})` s třídou `rez-440`. Animace je **výklad** a patří přímo do textu: před ní odstavec, který ji zdůvodní, a callout
  **Jak číst ukázku**, po ní věta, která shrne, co se ukázalo. Posuvníky a tlačítka (Plot ukázky) jsou **hraní** po výkladu, ne náhrada výkladu.
- Pro ladění `el.seek(scéna, t)` nastaví scénu a čas; scény se dají zkoušet v samostatné stránce bez Quarto.
- Texty na plátně jsou kratší než 460 px na řádek (plátno se zmenšuje), čísla s desetinnou čárkou, minus jako „−“.

## Technické zásady (prohlížečová odolnost)

- Šířka přes `width = columnWidth(Generators)` (každá kapitola má jednu úvodní buňku s importy). **Nikdy** nepoužívat vestavěné `width`.
- **Nezpůsobovat změnu výšky stránky po vytvoření buňky.** Buňka, na které závisí šířka, se po každé změně šířky vytvoří znovu.
  Pokud se pod ní po chvíli změní výška (například objeví popis), může vzniknout smyčka a animace bliká. `columnWidth` proto oznamuje jen skutečnou změnu šířky
  a `animation()` vykreslí první snímek ihned. Nový kód se tomu nesmí vyhýbat (žádné vkládání prvků do stránky z časovačů).
- **Rezervovat místo pro buňku.** OJS buňka je při načtení stránky prázdná a vyplní se až později, takže bez rezervy poskočí vše pod ní. Každé ukázce (posuvníky i graf) přidat `//| classes: rez-440` (třídy `rez-slider-2`, `rez-slider-3`, `rez-300`, `rez-330`, `rez-400`, `rez-420`, `rez-440`, `rez-560` jsou v `hag_custom.scss`, číslo je výška v pixelech mírně pod skutečnou výškou; u posuvníků je rezerva jen na jeden řádek, protože každý `viewof` je zvláštní výstup a rezerva by se násobila). Popisy pod grafem mají pevnou výšku (`min-height`), podmíněné boxy se nevkládají a neodebírají, jen mění obsah.
- **Stejné měřítko obou os** všude, kde jde o úhel, délku nebo kružnici (jinak kružnice vypadá jako elipsa). Nespoléhat na `aspectRatio`: při zadané výšce se ignoruje
  a vlastní okraje do ní nepočítá. Nastavit všechny čtyři okraje a výšku spočítat: (šířka − vodorovné okraje) · rozsah y / rozsah x + svislé okraje.
- Stav ukázky patří do objektu `state` uvnitř `animation()`, ne do globálních proměnných buňky. Pozor na proměnné mimo `state` (například odkazy na tlačítka), ty se vytvoří při každém překreslení buňky.
- Canvas se kreslí jen z `draw`, nic jiného do něj nesahá. Měnit velikost canvasu jen v `draw` s vymazáním (viz 032, blok se slovy).
- Používat jen to, co umí všechny běžné prohlížeče (Chrome, Edge, Opera, Vivaldi, Brave, Safari, Firefox): canvas 2D, `ResizeObserver`, `IntersectionObserver`, `Array.flatMap`.
  Nepoužívat `ctx.roundRect`, `structuredClone`, top-level `await` a podobné novinky bez ověření. Po změně vždy `quarto render` bez varování.

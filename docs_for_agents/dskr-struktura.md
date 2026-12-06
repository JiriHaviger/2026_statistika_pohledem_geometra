# Popisná statistika: návrh struktury části

Pracovní podklad pro autora (do knihy se nezařazuje). Vychází z draftů `dskr-01` až `dskr-06`.

## Hlavní linie

Seznam hodnot → tabulka četností → kumulativní četnosti → **empirická distribuční funkce** → kvantily jako čtení téže funkce pozpátku
→ třídy a histogram → teprve potom průměr, rozptyl a tvar.

Část popisuje jen data, která máme. Neodhaduje, netestuje, nemluví o intervalech spolehlivosti. Poměr $F$, rozdělení statistik
a zdůvodnění dělení $n-1$ jako vlastnosti odhadu patří do inferenční statistiky.

## Společné příklady (táhnou se celou částí)

| Příklad | Typ | K čemu |
|:---|:---|:---|
| počet vozidel v 10 domácnostech: 1, 2, 2, 2, 3, 3, 4, 5, 8, 11 | kardinální diskrétní, malý soubor | ruční výpočty, odlehlá hodnota |
| spokojenost zákazníků 1 až 10, 200 odpovědí | ordinální | četnosti, distribuční funkce, medián; otázka, zda smí být průměr |
| doba dojíždění do školy v minutách (nový) | kardinální spojitá, třídy | histogram, distribuční funkce z tříd, interpolace |
| tři dopravci, 18 zásilek | skupiny | rozklad rozptylu |

## Kapitoly

### Blok A: od tabulky k distribuční funkci

| Soubor | Pracovní titul | Obsah | Geometrie | Zdroj v draftech |
|:---|:---|:---|:---|:---|
| `dskr-01-tabulka-cetnosti` | Od seznamu k tabulce: kolikrát co nastalo | proměnná (stručně), absolutní a relativní četnost, sloupcový graf, modus; Graunt | četnosti jsou vektor; relativní četnosti leží na simplexu (pro tři kategorie trojúhelník) | dskr-01 (úvod, modus, graf), dskr-04 (úvod) |
| `dskr-02-distribucni-funkce` | Kolik jich je nejvýše: empirická distribuční funkce | kumulativní četnost, schodovitá funkce (plné a prázdné kolečko), pravděpodobnost intervalu jako rozdíl dvou hodnot | sčítání je matice se samými jedničkami pod diagonálou, odečítání sousedů ji vrací zpět | dskr-04 (tabulka), nově |
| `dskr-03-kvantily` | Obrácená otázka: kvantily, medián a krabicový graf | čtení funkce pozpátku, medián, kvartily, rozpětí, IQR, odlehlé hodnoty; Tukey; různé definice kvantilu rozbalovací | medián minimalizuje součet vzdáleností (norma L1) | dskr-01 (kvantily, box-plot), dskr-04 (kvantily) |
| `dskr-04-tridy-histogram` | Když se hodnoty neopakují: třídy, hustota a distribuční funkce | třídění, pravidla pro počet tříd, hustota (plocha), kumulativní distribuční funkce, interpolace kvantilu | histogram je funkce; zástupce třídy jako nekolmý průmět na přímku jedniček | dskr-01 (histogram), nově |

### Blok B: čísla, která tabulku shrnují

| Soubor | Pracovní titul | Obsah | Geometrie | Zdroj |
|:---|:---|:---|:---|:---|
| `dskr-05-prumer` | Těžiště tabulky: průměr | průměr ze seznamu a z tabulky (vážený), z tříd; srovnání s mediánem a modem | kolmý průmět na vektor jedniček; četnosti jako váhy ve skalárním součinu | dskr-02 (poloha), dskr-04 (těžiště), dskr-05 |
| `dskr-06-rozptyl` | Jak daleko od středu: rozptyl a směrodatná odchylka | výpočet z tabulky, výpočet přes průměr druhých mocnin, dělení n a n−1 jen jako dva zvyky | délka vektoru odchylek, Pythagorova věta; odchylky mají o rozměr méně | dskr-02 (variabilita), dskr-05 |
| `dskr-07-prepocty` | Aritmetika dat: lineární transformace | posun a násobek, z-skór, robustní standardizace, normalizace; co dělá posun s distribuční funkcí | posun jde podél vektoru jedniček, násobek mění délku | dskr-03 |
| `dskr-08-tvar` | Souměrnost a dlouhé chvosty: šikmost a špičatost | šikmost a špičatost z mocnin z-skórů, tvar v tabulce a obrázku, hranice špičatosti | z-skóry na sféře (pro tři hodnoty na kružnici), rozklad druhých mocnin v Pythagorově větě | dskr-02 (tvar) |
| `dskr-09-tvar-sfera` | Tvar jako natočení: sféra z-skórů | rozšíření pro zájemce: všechny tvary čtyř hodnot | koule z-skórů, šikmost 6abc, význačné body | nově |

### Blok C: porovnávání

| Soubor | Pracovní titul | Obsah | Geometrie | Zdroj |
|:---|:---|:---|:---|:---|
| `dskr-10-rozklad-rozptylu` | Rozdíly mezi skupinami a uvnitř nich | rozklad rozptylu pro dvě skupiny (příprava na t-test pro nezávislé výběry) a potom pro tři (příprava na ANOVU); podíl vysvětlený skupinami; **bez** poměru F | zobecnění průmětu na jedničky: podprostor o jednom směru na skupinu, pravoúhlý trojúhelník, počet rozměrů | dskr-06 |
| `dskr-11-dva-soubory` | Dvě proměnné: párově i nepárově | rozdíl spárovaných měření jako vektor (příprava na párový t-test); nezávislé skupiny: seřazení hodnot, dvě distribuční funkce, největší mezera a plocha mezi nimi | rozdíl vektorů a jeho průmět na jedničky; Wasserstein jako vzdálenost seřazených vektorů | nově |

Dvě proměnné (kontingenční tabulka, bodový graf, korelace) navrhuji zatím nezařazovat: korelaci a χ² už vykládá pravděpodobnost
a regrese patří do modelů.

## Návaznost na ostatní části (jen pasivní odkazy)

| Kapitola | Geometrické základy | Pravděpodobnost |
|:---|:---|:---|
| 01 | mat-01 vektory | prst-03 typy proměnných |
| 02 | mat-03 matice | prst-04 distribuční funkce |
| 03 | mat-10 normy | prst-05 kvantil diskrétní veličiny |
| 04 | mat-11 funkce jako vektory | prst-06 hustota a distribuční funkce |
| 05, 06 | mat-04, mat-05 | prst-04 střední hodnota, prst-08 rozptyl |
| 07 | mat-03 | prst-07 standardizované normální rozdělení |
| 09 | mat-02 báze a počet rozměrů | |
| 10 | mat-06 průmět do podprostoru | |
| 11 | mat-12 vzdálenost rozdělení | |

Rozdíl proti pravděpodobnosti, který je dobré v textu držet: tady se funkce **počítá z dat**, tam **popisuje model**.

## Nálezy v draftech (opravit při přepisu)

| Draft | Nález |
|:---|:---|
| dskr-04 | průměr spokojenosti vychází 1473 / 200 = 7,365, v textu je 7,56 |
| dskr-04 | u dolního kvartilu text porovnává s 0,5 místo 0,25 |
| dskr-04 | „Q₃ pomocí interpolací“ počítá pozici z rozsahu hodnot, ne z rozdělení četností; postup přepsat |
| dskr-04 | průměr z ordinální škály potřebuje upozornění |
| dskr-03 | zvýšení o 10 % je násobek 1,1, v textu 1,01 |
| dskr-03 | tabulka pro X+2: rozsah má být (3; 13), kvartily (4; 6,75), horní mez 10,88 |
| dskr-06 | poměr F a stupně volnosti pro test přesunout do inferenční statistiky |

## Doporučený postup

1. Napsat blok A (01 až 04) a projít ho v knize jako celek.
2. Blok B vzniká hlavně přepracováním `dskr-02` a `dskr-03`.
3. Blok C nakonec; 10 je nová kapitola.

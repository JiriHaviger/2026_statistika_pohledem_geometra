# Psaní a úprava kapitol: forma, osobnosti, kvíz, příklady

Platí pro všechny nové i upravované kapitoly. Barvy bloků, nadpisy a kvíz jsou technicky popsané v `bloky-a-tmavy-rezim.md`,
animace v `animace-konvence.md`. Tady je to, co spojuje kapitolu do jednoho stylu. Nemusí se to znovu ladit.

## Cílová skupina a příklady

- Studenti ekonomiky, managementu, datové vědy, pedagogiky a podobně. Příklady musí rozumět každý.
- Používat zkušenosti, které mají všichni: škola a studium (třída, obor, kolej, test, zápočet), bydlení a nájem, lékař a ordinace,
  pojištění (cesty, úrazy, nehody), práce a mzdy, kavárna a obchod, výroba (vadné kusy), losování, mince, kostky, karty.
- **Nestavět vše na autech.** Část čtenářů auta odmítá a náhodný výběr auta v půjčovně se v praxi nedělá. Auta jen tam, kde to sedí
  (typy proměnných: typ pohonu má benzín, naftu, elektro **i hybrid**).
- Mince: **líc a rub** (ne panna a orel, ne hlava a lev), platí pro koruny i eura.
- Čísla v příkladech se vždy spočítají (Python), kvíz i text musí sedět.

## Kapitola je samonosná

- Každá kapitola se dá číst samostatně. **Nepředpokládat znalost jiné kapitoly** a nepsat „jak jste počítali“, „jak už víte“, „připomeňme“,
  „stejně jako v kapitole o …“, „viz předchozí kapitola“. Potřebný pojem se krátce vysvětlí znovu, přímo v textu.
- Slova „předchozí“, „další“, „následující“, „dřívější“ kapitola se nepoužívají (pořadí kapitol se mění). Píše se jen „kapitola o …“.
- Odkazy na jiné kapitoly jsou **pasivní doplněk** („Podobný výpočet se dělá v deskriptivní statistice“, „viz kapitola o …“), nikdy podmínka pochopení.
  Text kolem odkazu musí dávat smysl, i když čtenář neklikne.
- Při přesunu draftu do knihy odkazy přepsat na skutečné soubory a z hlavičky odstranit poznámku „Draft k posouzení“.

## Stavba kapitoly

1. Úvodní odstavec s konkrétní otázkou, potom sekce `##`.
2. Po každém nadpisu **text**, nikdy hned callout, kód ani tabulka. Úroveň `###` se nepoužívá.
3. Pojem při definici `[pojem]{.highlight-term}`, jeden definiční výskyt v knize.
4. Důležité pravidlo nebo vzorec: callout **Zapamatujte si**. Častý omyl: **Pozor**. Konkrétní čísla: **Příklad**. Omezení: **Upozornění**.
5. Ukázky (OJS): před nimi callout **Jak číst ukázku** (Poznámka), viz pravidla níže.
6. Příklad s více částmi: nejdřív úvodní příklady, potom tabulka pojmů, potom pojmy použité na těch příkladech, teprve pod tím další příklady (rozbalovací).
7. Na konci: **Otestujte se**, potom **Klíčové poznatky** (callout-important), případně Reference. Bez nadpisu `## Shrnutí`.

### Rozbalovací bloky (`collapse="true"`)

Rozbalovat jen to, co lze přeskočit bez ztráty smyslu: odvození, pokročilé varianty, zdroje, dlouhé texty, rozšíření pro zájemce
(například negativně binomické rozdělení). Nerozbalovat vzorové příklady, které učí postup, ani Zapamatujte si, Pozor a Klíčové poznatky.
Text, na který se odkazuje tabulka nebo další výklad, se nerozbaluje.

### Callout „Jak číst ukázku“

- Nad interaktivní ukázkou **nikdy nepsat „Jak ovládat ukázku“**: že lze tlačítka a posuvníky ovládat, je samozřejmé. Obecné ovládání (Plynule, Pauza, +1, +10, +100, Restart) je jednou v `uvod.qmd`.
- Titulek je **„Jak číst ukázku“** (případně „Co ukázka ukazuje“). Text je krátký (2 až 4 věty) a říká **co se v obrázku děje** (barvy, osy, co je teorie a co data)
  a **co má čtenář zkusit a čeho si všimnout**: „Zkraťte délku: obdélník bude užší a vyšší.“, „Zkuste zmenšit urnu, rozdíl mezi variantami roste.“, „Změňte $\mu$ a $\sigma$ a ponechte $k$: pravděpodobnost se nezmění.“
- Popis jednotlivých tlačítek jen tam, kde není zřejmý (například tlačítko **B**, které zúží vesmír na jev $B$), a jednou větou.

## Jména osob a osobnosti v okraji

- V textu je jméno vždy kapitálkami s roky: `[Jméno (1749–1827)]{.smallcaps}` (pomlčka mezi roky). Styl je v `hag_custom.scss` (`.smallcaps`).
- Na každé stránce má být aspoň jedna historická osobnost (klidně i moderní, pokud je portrét s volnou licencí).
  V textu vždy věta, proč tam osoba je („tento pojem zavedl …“). Karta se vkládá **za** odstavec s touto větou, ne hned za nadpis:

```
::: {.column-margin .osobnost}
![](../assets/portrety/laplace.jpg)

**Pierre-Simon Laplace**  
*1749 – 1827, Paříž*

Dvě až tři věty o tom, čím se proslavil.
<small>Portrét: Wikimedia Commons, volné dílo</small>
:::
```

- Portréty jsou **uložené v `assets/portrety/`** (jpg, šířka 320 px), nikdy jen odkaz na web. Stahuje je
  `docs_for_agents/skripty/stahni-portret.py` (jen Public domain a CC0, server omezuje dotazy, skript čeká).
  Zdroj v kartě: `Portrét: Wikimedia Commons, volné dílo`. Licence CC BY (například Wellcome Collection) jen s uvedením zdroje a se souhlasem autora.
- Data o osobě (roky, díla) ověřit, nevymýšlet. Citáty nepsat, pokud je nelze doložit.
- **Když volný portrét není:** karta bez fotografie, ale s ilustrací principu ve dvou variantách (světlá a tmavá),
  vytvořenou skriptem `docs_for_agents/skripty/ilustrace.py` (jpg do `assets/portrety/`):

```
![](../assets/portrety/tukey-boxplot.jpg){.light-content}

![](../assets/portrety/tukey-boxplot-dark.jpg){.dark-content}
...
<small>Portrét není dostupný pod volnou licencí</small>
```

## Terminologie: nezávislost, nekorelovanost, souvislost

- **Psát „chvost“ (chvosty, těžké chvosty, ve chvostech), ne „ocas“.** V češtině se používají obě slova, kniha má jednotně chvost
  (pravostranný chvost, dlouhý chvost doprava). Platí i pro popisky v ukázkách a kvízech.
- **Nepsat „čtverec“ ve smyslu umocnění.** U čísel a veličin se píše **druhá mocnina** („druhá mocnina délky“, „součet druhých mocnin odchylek“,
  „špičatost je aspoň 1 plus druhá mocnina šikmosti“), jako přídavné jméno **kvadratický** („kvadratické jednotky“, „kvadratická odchylka“, „kvadratická forma“).
  Slovo **čtverec** jen pro skutečný geometrický útvar (jednotkový čtverec, čtverce nad stranami trojúhelníku v obrázku Pythagorovy věty, jednotková kružnice
  tvaru čtverce), v termínu „čtvercová matice (tabulka)“ a v zažitém názvu **metoda nejmenších čtverců**; „reziduální součet čtverců“ jen jako literární název
  v závorce. Platí i pro popisky v ukázkách, animacích a kvízech; funkce Excelu (`SUMA.ČTVERCŮ`) se nepřekládají.
- **Nepoužívat „zvon“, „zvonovitá křivka“** (v češtině se téměř nepoužívá). Psát „normální rozdělení“, „Gaussova křivka“, „tvar normálního rozdělení“.

- **Nezávislé** se píše jen tam, kde platí $P(A\cap B)=P(A)\,P(B)$, u veličin $p(x,y)=p(x)\,p(y)$ (žádná souvislost jakéhokoli tvaru).
- **Nekorelované** znamená $\rho=0$, tedy $\operatorname{Cov}(X,Y)=0$: žádná **lineární** souvislost. Nezávislé veličiny jsou nekorelované, obráceně ne
  (příklad $Y=X^2$ se symetrickým $X$). U společně normálních veličin jsou oba pojmy totéž.
- Vzorce pro rozptyl součtu, rozdílu a průměru ($\operatorname{Var}(X\pm Y)=\operatorname{Var}X+\operatorname{Var}Y$) vyžadují jen **nekorelovanost**. Píše se „nekorelované (tedy i nezávislé)“.
- Pro obecnou souvislost se používá **souvislost** (bez dalšího přívlastku). Míra souvislosti kategorií je $\chi^2$ a Cramérovo $V$, čísel korelace.
- Test nezávislosti (kategorie, $\chi^2$) a test korelace ($\rho=0$) se v této části knihy nepočítají. Patří do inferenční statistiky.

## Značení střední hodnoty: číslo $\mu$, operátor $\operatorname{E}$

- **Číslo** (střední hodnota veličiny) je vždy $\mu$, podle potřeby s indexem: $\mu_X$, $\mu_{X+Y}=\mu_X+\mu_Y$, $\mu_{aX+b}=a\mu_X+b$, $\mu_{\bar X}=\mu$.
  Rozptyl $\sigma^2$, $\sigma_X^2$. Index nahradí většinu závorek.
- **Operátor** se píše **rovně** jako $\lim$, $\sum$ nebo $\operatorname{Var}$: `\operatorname{E}` (ne kurzívou $E$, ne tučně, ne $E_X$, to v literatuře
  znamená střední hodnotu přes rozdělení $X$). Jen tam, kde se střední hodnota bere z **výrazu**: $\operatorname{E}X^2$, $\operatorname{E}Z^3$, $\operatorname{E}S^2=\sigma^2$, $\operatorname{E}\hat\theta-\theta$.
  U jednoduchého argumentu bez závorek, závorky jen u složeného výrazu: $\operatorname{E}(X+Y)^2$, $\operatorname{E}(Y\mid X=x)$. Vnořené $E(\ldots E(\ldots))$ nepsat, nahradit $\mu$.
- V hlavním textu přednostně slovy („šikmost je střední hodnota třetí mocniny $z$“). Kde se $\operatorname{E}$ v kapitole objeví poprvé, stojí věta, že je to
  operátor „střední hodnota výrazu za ním“ (kapitola je samonosná).
- U dat je průměr $\bar x$ (výběrový), $\operatorname{E}$ a $\mu$ patří k rozdělení. Očekávané četnosti $E_{ij}$ v tabulce chí-kvadrát jsou jiný symbol a zůstávají kurzívou.
- Kvízy jsou prostý text, tam se píše „E(Y | X = x)“ nebo slovy.

## Geometrický pohled a úspora vzorců

Kniha se nazývá „pohledem geometra“. Není to jen název: v každé kapitole má být aspoň odstavec, který ukáže, že se téma dá **vidět** jako délky, úhly, průměty nebo vzdálenosti.
Neobracíme tím látku, jen k obvyklému výkladu přidáváme druhou, vizuální vrstvu. Vzorové kapitoly: `01-pravdepodobnost/prst-10a-geometrie-nahodnych-velicin.qmd`
(vektory, úhly, průměty) a `01-pravdepodobnost/prst-16a-vzdalenost-rozdeleni.qmd` (funkce jako vektory, metriky).

**Slovník překladu (používat jednotně):**

| Statistika | Geometrie |
|:---|:---|
| náhodná veličina po odečtení průměru, odchylky pozorování od průměru | vektor |
| střední hodnota $\mu$, průměr $\bar x$ | souřadnice kolmého průmětu na vektor jedniček (konstantu): $\bar x=\mathbf 1^+\mathbf x$ |
| odečtení průměru (centrování) | zbytek po průmětu na jedničky, centrovací matice $I-\tfrac1n\mathbf 1\mathbf 1^\top$ |
| průměr, regrese, ANOVA | jeden vzorec $A^+\mathbf y$ pro různé matice $A$ (jedničky; jedničky a $x$; indikátory skupin) |
| směrodatná odchylka | délka vektoru |
| rozptyl | druhá mocnina délky |
| kovariance | skalární součin |
| korelace | kosinus úhlu |
| nekorelované veličiny | kolmé vektory |
| rozptyl součtu | Pythagorova věta (nekorelované) nebo kosinová věta (korelované) |
| regrese, podmíněný průměr $\operatorname{E}(Y\mid X)$ | kolmý průmět do podprostoru funkcí $X$ |
| $R^2$, rozklad rozptylu (ANOVA) | druhá mocnina kosinu, Pythagorova věta pro dvě kolmé složky |
| stupně volnosti | počet rozměrů podprostoru |
| $\chi^2$, $t$, $F$ | druhá mocnina délky, poměr délek, poměr druhých mocnin délek |
| kovarianční matice | metrika: Mahalanobisova vzdálenost je obyčejná po vybělení |
| parciální korelace | kosinus úhlu mezi zbytky po průmětu na třetí veličinu |
| nejmenší čtverce, maximální věrohodnost u normálních dat | nejkratší vzdálenost, kolmý průmět |
| hustoty, pravděpodobnostní funkce | vektory v prostoru funkcí; vzdálenosti: celková variace, Kolmogorov, Hellinger, $L^2$, Wasserstein |
| Fisherova informace | metrika na prostoru parametrů (stejný krok parametru je jiný krok mezi rozděleními) |

**Jak psát:**

- Geometrii vykládat **slovy a obrázkem** (ukázka s vektory, průměty, rotací os), ne dalšími vzorci. Odstavec „Geometricky:“ může stát v textu,
  podrobnější nebo pokročilou verzi dát do rozbalovacího bloku „Pro zájemce“.
- Kolmost znamená jen **nekorelovanost** (ne nezávislost), úhel měří jen lineární souvislost; tento varovný odstavec patří vždy ke geometrii korelace.
- Odkazy na kapitoly o geometrii jen pasivně. Každá kapitola musí obsahovat potřebný minimální slovník (co je délka a úhel), ne jen odkaz.
- U každé nové kapitoly zvážit, kde je „kolmý průmět“, „vzdálenost“ nebo „počet rozměrů“.

**Úspora vzorců.** Každý další vzorec odvádí pozornost od principu a snižuje počet čtenářů:

- Zobrazený vzorec (`$$…$$`) jen pro definici a hlavní větu kapitoly. Ostatní zapsat slovy nebo uvnitř věty (`$…$`).
- Rámeček **Zapamatujte si** má nést větu v češtině, vzorec jen pokud je to opravdu pravidlo k pamatování.
- **Klíčové poznatky** psát slovy, symboly jen tam, kde bez nich věta nedává smysl.
- Odvození, pokročilé tvary (hustota vícerozměrného rozdělení, exponenciální rodina, maticový zápis) patří do rozbalovacích bloků „Pro zájemce“.
- Před přidáním vzorce zvážit, zda stačí obrázek, ukázka nebo věta.

## Kvíz „Otestujte se“

- Technika: `assets/kviz.js`, zápis a rozložení v `bloky-a-tmavy-rezim.md`. Rozložení zadání | odpovědi | výsledek.
- Otázky jsou **praktické**, bez umělého natahování, počet není pevný (5 až 10 podle látky). Delší zadání příkladu (`zadani`, volitelně `tabulka`)
  a k němu několik otázek. Každý scénář z jiného prostředí (škola, lékař, pojišťovna, výroba), ne pořád stejný.
- Správná odpověď má v `why` stručný výpočet nebo důvod. Špatné distraktory odpovídají typickým chybám (součin místo součtu, nezávislost místo neslučitelnosti).
- **Rozdělení pravděpodobnosti:** po výběru typu se ptáme na parametry se správným počtem: binomické n a π (2), geometrické π (1),
  hypergeometrické N, M a n (3), Poissonovo λ (1). Mezi odpověďmi jsou i sady s nesprávným počtem parametrů. Negativně binomické se v kvízu neptá.
- Text otázek je prostý text (bez LaTeXu), vzorce Unicode znaky.
- Typy proměnných: do bloku patří i ukázka „Určete typ proměnné u každé položky“.

## Technická upozornění při úpravách

- LaTeX v Python řetězcích: `\b`, `\f`, `\a`, `\t` se rozpadnou na řídicí znaky. Vzorce vkládat nástrojem Edit/Write, nebo v Pythonu jen v raw
  řetězci, a po úpravě zkontrolovat řídicí znaky (kódy pod 32 kromě konců řádků).
- Soubory kapitol mají CRLF. Při úpravě skriptem zachovat konce řádků. Před commitem `quarto render` bez varování.
- Při každém vložení fenced divů (`:::`) zkontrolovat vyváženost (každý otevřený je zavřený) a prázdný řádek před `:::`.
- Obrázky do kapitol dávat do `assets/`, cesta je relativní k souboru kapitoly (`../assets/...`, v `index.qmd` bez `../`).

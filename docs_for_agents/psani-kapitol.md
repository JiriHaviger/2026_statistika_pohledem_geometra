# Psaní kapitol: od obrázku k textu

Platí pro všechny nové i upravované kapitoly. Hlavní zásada **„Nejdřív obrázek, potom text a vzorec“** je v `CLAUDE.md` (co a proč),
tady je, **jak** ji provést. Barvy bloků, nadpisy a kvíz jsou technicky popsané v `bloky-a-tmavy-rezim.md`, animace v `animace-konvence.md`.

## Postup: jak kapitola vzniká

1. **Hlavní myšlenky.** Vypsat dvě až čtyři věty, které si má čtenář odnést.
2. **Obrázek ke každé z nich.** Co je na něm nakreslené, co se pohne a které číslo se při tom změní. Pomůže slovník níže (sloupec „Jak to nakreslit“).
   Myšlenka, ke které obrázek nejde vymyslet, patří do „Pro zájemce“, nebo je třeba ji říct jinak.
3. **Jeden číselný příklad** s hezkými čísly (například matice s vlastními čísly 6 a 1), který projde všemi obrázky, vzorci i textem.
4. **Vzorec.** Zapsat až potom a přiřadit každému jeho členu, co je to v obrázku.
5. **Text.** Doplnit jen to, co obrázek neřekne: otázku na začátku, důvod, proč se na obrázek dívat, jednu větu shrnutí a meze platnosti.
6. **Kontrola.** Projít jen obrázky, titulky scén a popisky: dává hlavní myšlenka smysl i bez textu? Potom škrtnout odstavce, které obrázek jen opakují.

U starší kapitoly, která je psaná textem, se postupuje stejně: najít odstavce „Geometricky…“ a nahradit je obrázkem. Neopisovat je jinými slovy.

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

1. Úvodní odstavec s konkrétní otázkou, potom sekce `##`. Texty vykají.
   Sekce má obvykle pořadí **krátký důvod → Jak číst ukázku → obrázek nebo animace → věta shrnutí → vzorec nebo Zapamatujte si**.
2. Po každém nadpisu **text**, nikdy hned callout, kód ani tabulka. Úroveň `###` se nepoužívá.
3. Pojem při definici `[pojem]{.highlight-term}`, jeden definiční výskyt v knize.
4. Důležité pravidlo nebo vzorec: callout **Zapamatujte si**. Častý omyl: **Pozor**. Konkrétní čísla: **Příklad**. Omezení: **Upozornění**.
5. Animace po scénách (výklad) stojí před posuvníkovou ukázkou (hraní). Před každou je callout **Jak číst ukázku** (Poznámka), viz pravidla níže.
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

## Název vektoru $\mathbf e=\mathbf y-\hat{\mathbf y}$ (nikdy „zbytek“)

Slovo **zbytek** se v knize nepoužívá vůbec (v matematice je to zbytek po dělení, a pro vektor $\mathbf e$ se hodí přesnější názvy). Slovo **chyba** (chyba měření, chyba předpovědi modelu oproti realitě) vadit nemá, není to odborný termín. Název podle části knihy:

| Kde | Název | Poznámka |
|:---|:---|:---|
| Geometrické základy (`mat-NN`) | **vektor projekce** | spojnice bodu s jeho průmětem; při první zmínce v kapitole vysvětlit; ve větě o statistice se dodá „ve statistice reziduum“ |
| Popisná statistika (`dskr-NN`) | **vektor odchylek** | odchylky od průměru nebo od průměru skupiny |
| Regresní modely (`mod-NN`) | **reziduum**, vektor reziduí | součet druhých mocnin reziduí, rozptyl reziduí |

- V pravděpodobnosti (`prst-NN`) se zatím píše **chyba předpovědi** a tam, kde jde o odchylky od průměru, **vektor odchylek**. Rozhodnuto nebylo, držet se toho, co kapitola už má.
- Platí i pro popisky v animacích, tabulkách, kvízech a komentáře u kódu (název proměnné v kódu se nemění).
- Ani v jiných významech (nevybrané vrstvy rozkladu, $1-F$, zbývající plocha) se „zbytek“ nepíše: „chyba zjednodušení“, „zbývající plocha“. Výjimkou by mohla být postupná modelace (nejdřív hlavní trend, potom reziduum, třeba regresní stromy), ale té se kniha zatím nevěnuje a je lepší se jí vyhnout.

## Prostor proměnných a prostor pozorování

Prostor se jmenuje **podle os** (mezinárodní zvyklost). Zavedeno v `mat-00`, v celé knize používat jen tyto dva názvy.
**Platí pro každý nový i upravovaný text: kapitoly, drafty v `_drafts/` i nové části knihy (testování, modely).**

| Název | Osy | Co se kreslí | Datová matice | K čemu |
|:---|:---|:---|:---|:---|
| **prostor proměnných** (*variable space*) | proměnné | pozorování jako **body** | řádky | bodový graf, elipsy, odlehlé hodnoty, hlavní komponenty, shluky |
| **prostor pozorování** (*observation space*, *subject space*) | pozorování | proměnné jako **vektory** | sloupce | délka, úhel, průmět, regrese, rozklad rozptylu, stupně volnosti |

- Nepoužívat „prostor případů“, „prostor testů“, „prostor studentů“ ani „prostor objektů“. Řádek datové matice je **pozorování**, sloupec **proměnná**.
- U obrázku s daty uvést, ve kterém prostoru jsme. Když kapitola mezi prostory přechází, říct to větou (elipsa je v prostoru proměnných, úhel mezi veličinami v prostoru pozorování).
- Týká se to i **popisků scén** v `assets/scene-*.js`, calloutů **Jak číst ukázku** a kvízu.
- Při prvním výskytu v kapitole stručně říct, co je na osách („v prostoru pozorování (osy jsou studenti)“), kapitola je samonosná.
  `[…]{.highlight-term}` se u těchto pojmů nepoužívá, definice je jen v `mat-00`.
- Pojmy se **nepoužívají**, kde nejde o datovou matici: vektor četností, trojúhelník pravděpodobností, prostor funkcí, náhodné veličiny.
- U náhodných veličin (bez dat) se mluví o prostoru náhodných veličin; je to obdoba prostoru pozorování.

## Typografie matematických symbolů: vektor, matice, skalár, báze

Platí pro **celou knihu**: kapitoly, drafty, animace na plátně i popisky v OJS ukázkách.

| Co | Zápis | Příklad |
|:---|:---|:---|
| **vektor** (sloupec čísel, vektor dat, vektor jedniček) | stojatě, tučně, malým písmem | `\mathbf y`, `\mathbf e`, `\hat{\mathbf y}`, `\mathbf 1`, `\mathbf 0` |
| **matice** | stojatě, tučně, velkým písmem | `\mathbf B`, `\mathbf P`, `\mathbf A`, `\mathbf M`, `\mathbf I`, `\boldsymbol\Sigma`, `\mathbf B^\top`, `\mathbf B^+` |
| **skalár** (číslo, koeficient, rozměr, konstanta) | kurzívou | `c_1`, `k`, `n`, `\sigma`, `\lambda` |
| **náhodná veličina** | kurzívou, velké písmeno (zvyklost) | `X`, `Y`, `Z` |
| **bod, jev, rozdělení** | kurzívou, velké písmeno | bod `A`, jev `A`, rozdělení `P` |

- **Báze a koeficienty:** bázové vektory jsou $\mathbf b_1,\mathbf b_2,\dots$ (vektory, tedy tučně), **matice báze** $\mathbf B=(\mathbf b_1\ \mathbf b_2\ \dots)$ (dříve „matice plánu“ $X$) se v celé knize jmenuje $\mathbf B$, **koeficienty** (souřadnice v bázi) jsou skaláry $c_1,c_2,\dots$ a jejich sloupec je vektor $\mathbf c$. Rozklad: $\hat{\mathbf y}=c_1\mathbf b_1+c_2\mathbf b_2=\mathbf B\mathbf c$, koeficienty $\mathbf c=\mathbf B^+\mathbf y$, projekce $\mathbf P=\mathbf B\mathbf B^+$. Pojem **báze** se vysvětluje v `mat-02`, jinde se používá bez znovu definování (`[…]{.highlight-term}` jen tam). Obecné vektory, které nejsou báze (například dva vektory pro úhel), mohou mít jiná písmena ($\mathbf a$, $\mathbf u$, $\mathbf v$).
- **Koeficienty:** v geometrických částech (matematika, popisná statistika) jsou $c_1,c_2,\dots$ (vektor $\mathbf c$). V regresních a modelových kapitolách (`mod-*`) jsou klasická řecká $\beta_0,\beta_1,\dots$ pro model a $\hat\beta_0,\hat\beta_1,\dots$ pro odhad; spojení se řekne jednou větou, $\beta_{j-1}=c_j$ (úsek $c_1=\beta_0$, sklon $c_2=\beta_1$; vektory se číslují od 1, koeficienty modelu od 0). **Latinské $b_0,b_1$ pro koeficienty se v knize nepoužívá**, kolidovalo by s bázovými vektory $\mathbf b_j$.
- **Závislá a nezávislá proměnná:** $x$ je nezávislá (vysvětlující, prediktor) a $y$ závislá (vysvětlovaná), shodně s nástroji pro analýzu dat. Vektory $\mathbf x$ a $\mathbf y$. Sloupec matice báze může být právě $\mathbf x$ (například $\mathbf b_2=\mathbf x$).
- **Odvození modelu v ukázce:** nejdřív rovnice pro **jedno pozorování** ve skalárech ($\hat y_i=c_1+c_2x_i$), potom vektorově pro všechna pozorování ($\hat{\mathbf y}=c_1\mathbf b_1+c_2\mathbf b_2$), potom po sloupcích s čísly a nakonec maticově $\mathbf B\mathbf c$. Vzor: animace v `mat-06`.
- **Funkce** se píšou kurzívou ($f$, $g$) i tehdy, když jsou vektory v prostoru funkcí. Bázové funkce $1$, $x$, $x^2$ mají koeficienty $c_1,c_2,c_3$.
- Prvek vektoru je skalár (kurzíva): $y_1$, $e_i$. Index u vektoru patří k vektoru: $\mathbf b_1$ (tučně i s indexem).
- Autor preferuje stojaté bezpatkové písmo i ve vzorcích; v MathJaxu je zatím jen stojaté tučné (`\mathbf`, s patkami). Bezpatkové písmo se zavede až půjde ověřit v prohlížeči.

**V animacích na plátně** (`assets/scenes.js`):

- `rich([...])`: předpona `"*"` je stojatá tučná bezpatková (vektor, matice), `"~"` rovný text, bez předpony kurzíva (skalár). Příklad: `rich(["*y", "~ = ", "c", "_1", "*b", "_1"], …)`.
- `vm("{c} = ({B}ᵀ{B})⁻¹{B}ᵀ{y}")` rozdělí řetězec na části pro `rich()`: ve složených závorkách je vektor nebo matice, ostatní písmena jsou skalár, zbytek rovný text. Pro české věty v popisku `vm()` nepoužívat (písmena by byla kurzívou), psát části ručně: `["~přímka ", "c", "~ · ", "*1"]`.
- Matice a sloupcové vektory kreslí `matrix()`; názvy nad nimi psát přes `rich(vm("{y}"), …)`, ne přes `text()`.

**V OJS ukázkách** (`assets/geomtex.js`):

- `cisla([{n: "matice {A}", …}])`: popisek `n` bere `{…}` jako tučný text.
- `vz("{e} = {y} − c · {1}")` vrátí prvek s tučnými částmi pro vložení do `html` šablony (nadpisy sloupců vektorů, popisky `y = …`).
- `mat()` a `vec()` píšou jen čísla v závorkách, název patří do popisku vedle.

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

## Slovník: statistika, geometrie, jak to nakreslit

Překlad používat jednotně. Prostřední sloupec sám o sobě **nestačí**, v kapitole má být vidět to, co je v posledním.

| Statistika | Geometrie | Jak to nakreslit |
|:---|:---|:---|
| veličina nebo proměnná po odečtení průměru | vektor | vektor v prostoru pozorování, vedle něj jeho čísla |
| střední hodnota $\mu$, průměr $\bar x$ | souřadnice kolmého průmětu na vektor jedniček: $\bar x=\mathbf 1^+\mathbf x$ | kolmice z bodu dat na přímku jedniček, pata zvýrazněná |
| odečtení průměru (centrování) | vektor odchylek (po průmětu na jedničky), matice $I-\tfrac1n\mathbf 1\mathbf 1^\top$ | úsečka od paty k bodu dat, složky jsou odchylky |
| průměr, regrese, ANOVA | jeden vzorec $\mathbf B^+\mathbf y$ pro různé matice báze $\mathbf B$ | tentýž vektor $\mathbf y$ a jeho průmět na přímku nebo do roviny |
| směrodatná odchylka | délka vektoru; v daném směru polovina stínu elipsy | délka úsečky, otáčející se stín elipsy |
| rozptyl | druhá mocnina délky; kvadratická forma $\mathbf c^\top\boldsymbol\Sigma\mathbf c$ | výška mísy nad směrem $\mathbf c$ |
| kovariance | skalární součin | stín jednoho vektoru na druhý krát délka druhého |
| korelace | kosinus úhlu | dva vektory a oblouk úhlu, vedle bodový graf |
| nekorelované veličiny | kolmé vektory | značka pravého úhlu |
| rozptyl součtu | Pythagorova nebo kosinová věta | trojúhelník ze dvou vektorů a jejich součtu |
| regrese, podmíněný průměr $\operatorname{E}(Y\mid X)$ | kolmý průmět do podprostoru funkcí $X$ | kolmice z konce $\mathbf y$ do roviny |
| $R^2$, rozklad rozptylu (ANOVA) | druhá mocnina kosinu, Pythagorova věta | pravoúhlý trojúhelník: celek, vysvětlená část, vektor odchylek |
| stupně volnosti | počet rozměrů podprostoru | přímka, rovina, prostor, ve kterém se vektor smí pohybovat |
| $\chi^2$, $t$, $F$ | druhá mocnina délky, poměr délek, poměr druhých mocnin délek | vektor náhodné délky, úhel vektoru k podprostoru |
| kovarianční matice | elipsa, kvadratická forma a metrika | elipsa kolem mraku bodů; otočení do hlavních os a sjednocení měřítka |
| Mahalanobisova vzdálenost | obyčejná vzdálenost ve standardizovaných souřadnicích | dva stejně vzdálené body, elipsa se změní na kružnici |
| vlastní vektory a čísla $\boldsymbol\Sigma$ | hlavní osy, rozptyly v jejich směru | osy elipsy, nejvyšší a nejnižší místo okraje mísy |
| parciální korelace | kosinus úhlu mezi vektory odchylek po průmětu na třetí veličinu | stíny dvou vektorů na rovinu kolmou k třetímu, pohled shora |
| nejmenší čtverce, maximální věrohodnost u normálních dat | nejkratší vzdálenost, kolmý průmět | posouvání bodu po přímce, délka vektoru odchylek se mění |
| hustoty, pravděpodobnostní funkce | vektory v prostoru funkcí, různé vzdálenosti | dvě křivky a plocha mezi nimi, bod v trojúhelníku rozdělení |
| Fisherova informace | metrika na prostoru parametrů | stejný krok parametru, různě velký posun křivky |

Vzorové kapitoly a animace:

| Kde | Co je vidět |
|:---|:---|
| `prst-13` (`scene-kovariance.js`, `scene-parcialni.js`) | kvadratická forma jako mísa, standardizace, parciální korelace jako stíny; **hlavní vzor** pro pořadí obrázek, shrnutí, vzorec |
| `mat-00` (ukázka s datovou maticí) | tatáž čísla v prostoru proměnných a v prostoru pozorování |
| `dskr-10`, `prst-11` (`scene-anova.js`, `scene-geom.js`) | rozklad rozptylu, skládání vektorů |
| `prst-10a`, `prst-16a` | obsahově dobré (veličiny a rozdělení jako vektory), geometrie je ale zčásti jen v textu |

**Na co nezapomenout:**

- Kolmost znamená jen **nekorelovanost** (ne nezávislost), úhel měří jen lineární souvislost. Toto upozornění patří vždy ke geometrii korelace.
- Minimální slovník (co je délka a úhel) má kapitola ve svém obrázku. Odkazy na geometrické kapitoly jsou jen pasivní.
- Souřadnicím, ve kterých je kovarianční matice jednotková, se říká **standardizované souřadnice**. „Bělení“ (*whitening*) jen jako jednorázová poznámka.

## Vzorce

Vzorcům se nevyhýbáme, ale čtenář je má **přečíst z obrázku**. Vzorec bez obrázku odvádí pozornost od principu.

- Zobrazený vzorec (`$$…$$`) jen pro definici a hlavní větu kapitoly, obvykle **až za obrázkem**. Věta u něj říká, co je který člen
  („v čitateli je skalární součin stínů, ve jmenovateli jejich délky“). Ostatní zapsat slovy nebo uvnitř věty (`$…$`).
- Čísla ve vzorci a v obrázku jsou stejná a mají, pokud to jde, stejnou barvu.
- Rámeček **Zapamatujte si** má nést větu v češtině, vzorec jen pokud je to opravdu pravidlo k pamatování.
- **Klíčové poznatky** psát slovy, symboly jen tam, kde bez nich věta nedává smysl.
- Odvození a pokročilé tvary (hustota vícerozměrného rozdělení, exponenciální rodina) patří do rozbalovacích bloků „Pro zájemce“.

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

# CLAUDE.md

@docs_for_agents/AGENTS.md
@docs_for_agents/animace-konvence.md
@docs_for_agents/bloky-a-tmavy-rezim.md
@docs_for_agents/psani-kapitol.md

## Záměr a spolupráce

Kniha **„Statistika pohledem geometra“** ukazuje statistiku jako geometrii. **Základ je vizualizace a geometrický pohled, text je doplněk**, vzorec je zápis toho,
co už čtenář viděl. Podle toho se rozhoduje o všem: co v kapitole bude, v jakém pořadí a co se vynechá.

- Knihu píše a ladí autor **v chatu s Claudem**. Nepředává se samostatným agentům ani generátoru (složka se z historických důvodů jmenuje `docs_for_agents/`).
- Claude tuto zásadu uplatňuje **sám od sebe**, i když ji autor v zadání nezopakuje. Když autor chce „doplnit vysvětlení“, první návrh je obrázek, ne odstavec.
- Když Claude při úpravě narazí na místo, kde je geometrie jen popsaná slovy, upozorní na ně a navrhne, co by tam mělo být vidět.
- Novou ukázku nebo animaci si Claude před odevzdáním **prohlédne v prohlížeči** (Chrome bez okna, snímek obrazovky), ne jen vyrenderuje.

### Kde co je

Soubory z řádků `@…` nahoře se načítají samy při každém spuštění, platí tedy stejně jako tento text.

| Soubor | Odpovídá na otázku |
|:---|:---|
| `CLAUDE.md` | **co a proč**: záměr, hlavní zásada, pravidla spolupráce, struktura projektu |
| `docs_for_agents/psani-kapitol.md` | **jak psát**: postup od obrázku k textu, slovník „statistika, geometrie, jak to nakreslit“, názvy a značení, kvíz, osobnosti |
| `docs_for_agents/animace-konvence.md` | **jak kreslit**: význam barev, scény, ovládání, technika OJS |
| `docs_for_agents/bloky-a-tmavy-rezim.md` | **jak vypadají bloky** a tmavý režim |
| `docs_for_agents/AGENTS.md` | obecný způsob práce a komunikace |
| `TO_DO.md` | **co zbývá**: stav kapitol a plán (nenačítá se sám, přečíst při otázce na plán) |

Kdyby si dokumenty odporovaly, platí `CLAUDE.md` a na rozpor se upozorní autor.

## Nejdřív obrázek, potom text a vzorec (hlavní zásada knihy)

Čtenář má princip **vidět**, ne si ho jen přečíst. „Každý vzorec odvádí polovinu čtenářů“ a „obrázek je víc než pěkně postavený text“.
Geometrické slovo v odstavci („kolmý průmět“, „délka vektoru“) **není** geometrický pohled, dokud ho čtenář nevidí nakreslené.

- **Pořadí návrhu:** nejdřív rozhodnout, co bude na obrázku a co se v něm pohne, teprve potom psát text. Text je doprovod obrázku.
- **Každá hlavní myšlenka kapitoly má vlastní obrázek nebo animaci.** Odstavec začínající „Geometricky…“ bez obrázku je signál, že obrázek chybí.
- **Obrázek používá prostředky lineární algebry:** vektory, průměty a stíny, elipsy, otočení a natažení sítě, plochy a vrstevnice, matice, která se mění spolu s obrázkem.
- **Vzorcům se nevyhýbat, ale ukázat je.** Zobrazený vzorec má vedle sebe obrázek, kde je každý jeho člen vidět jako délka, plocha, úhel nebo výška, pokud možno stejnou barvou a se skutečnými čísly.
- **Jeden malý číselný příklad** s hezkými čísly projde celým obrázkem, ať si čtenář může vzorec ověřit očima.
- **Přesnost proti názornosti:** v hlavním textu vyhrává názornost (bez nepravdivých tvrzení), přesné znění a výjimky patří do „Pro zájemce“ nebo „Pozor“.
- **Kontrola před odevzdáním:** pochopí čtenář hlavní myšlenku, když si prohlédne jen obrázky a jejich popisky? Pokud ne, chybí obrázek, ne odstavec.
  Co obrázek ukázal, text znovu nepopisuje, jen to jednou větou shrne.

Vzor: `prst-13-vicerozmerne-normalni.qmd` s animacemi `assets/scene-kovariance.js` (stín elipsy, mísa kvadratické formy, otočení a sjednocení měřítka)
a `assets/scene-parcialni.js` (parciální korelace jako úhel mezi stíny).

### Co to znamená v každé kapitole

- Náhodné veličiny jsou vektory (směrodatná odchylka je délka, korelace kosinus úhlu, nekorelované veličiny jsou kolmé), regrese a podmíněný průměr jsou kolmé průměty,
  počet stupňů volnosti je počet rozměrů, rozdělení (hustoty) jsou vektory v prostoru funkcí s různými vzdálenostmi, kovarianční matice je metrika,
  Fisherova informace je metrika na parametrech. Jak se co kreslí, je ve slovníku v `psani-kapitol.md`.
- Vyprávěcí animace po scénách (`assets/scenes.js`) jsou **součást výkladu**: před nimi krátký důvod, po nich shrnutí. Posuvníkové ukázky jsou hraní navíc.
  Nic nevkládat uměle: animace musí dávat smysl v toku kapitoly.
- **Každý obrázek a výklad s daty říká, ve kterém prostoru jsme: prostor proměnných** (osy jsou proměnné, pozorování jsou body) nebo
  **prostor pozorování** (osy jsou pozorování, proměnné jsou vektory). Platí pro všechny kapitoly, drafty i nové části; pravidla jsou v `psani-kapitol.md`.
- Zobrazených vzorců je v kapitole jen několik (definice, hlavní věta) a každý je vidět v obrázku. Ostatní slovy nebo v bloku „Pro zájemce“.

## Tento projekt

Quarto kniha **„Statistika pohledem geometra“** (autor Jirka Haviger), publikovaná na GitHub Pages.
Starý název „Havi Notes“ se už nepoužívá.

### Struktura

- `_quarto.yml` – seznam kapitol (`book.chapters`) a téma (`hag_custom.scss`).
- `01-pravdepodobnost/` – kapitoly knihy (`*.qmd`).
  Kapitoly mají jednotnou YAML hlavičku (jen `title:`, bez nadpisu `#`). Společná nastavení složky jsou v `_metadata.yml`
  (u pravděpodobnosti `execute: echo: false`), takže se v buňkách nepíše `//| echo: false`.
  Úvod části (`01-pravdepodobnost/intro.qmd`, zapojený přes `part:` v `_quarto.yml`) je záměrně obecný, **nevyjmenovává kapitoly**
  (jen průběh části a jak je kapitoly uspořádány; barevná konvence a ovládání ukázek jsou v `uvod.qmd`; přehled kapitol jsou generované dlaždice), takže přidání kapitoly nevyžaduje jeho úpravu.
  Forma textu (vykání, nadpisy, jména osob, osobnosti v okraji) je v `psani-kapitol.md`.
- Rozcestníky s dlaždicemi: `index.qmd` (části knihy) a `intro.qmd` každé části (kapitoly) vkládají `_dlazdice.qmd`, které před renderem
  generuje `docs_for_agents/skripty/dlazdice.py` (`pre-render`). Soubory `_dlazdice.qmd` se ručně neupravují. Nová kapitola potřebuje
  `description:` (nebo větu v `POPISY` ve skriptu) a ikonu v `dlazdice_ikony.py`; nová část řádek v `CASTI`.
- `02-popisna-statistika/` – část „Popisná statistika“ (`dskr-01` až `dskr-11`, struktura a návaznosti v `docs_for_agents/dskr-struktura.md`).
  Společná data a pomůcky jsou v `assets/dskr.js` (včetně tlačítek `volba()` a popisků os `osa`), animace v `assets/scene-dskr.js`,
  `assets/scene-sfera.js` a `assets/scene-parove.js`. Kapitola `dskr-09-tvar-sfera` je rozšíření pro zájemce. Jinak platí totéž co u pravděpodobnosti.
- `_drafts/` – pracovní místo pro rozpracované texty (Quarto složky začínající `_` nerenderuje). Leží tu všechny kapitoly,
  které nejsou v `_quarto.yml`; ve složkách částí jsou jen kapitoly zařazené do knihy. Ukládají se sem jen `*.qmd` (HTML náhledy po prohlédnutí smazat). Přehled, co je rozepsané a co dál, je v `TO_DO.md`.
- `_archiv/` – odložený generátor kapitol (CrewAI), staré podklady a zálohy (včetně původních textů popisné statistiky v `puvodni-dskr/`). Nepoužívá se, nečíst a neupravovat bez pokynu
  (Quarto složku s `_` nerenderuje). Kniha se píše a ladí přímo s Claudem.
- `docs_for_agents/` – konvence pro Clauda (`animace-konvence.md`, `bloky-a-tmavy-rezim.md`, `psani-kapitol.md`, `jhrules/README.md`),
  skripty pro portréty a ilustrace (`skripty/`)
  a vzorové OJS buňky `ojs_vzory.qmd` (prohlídka: `quarto preview` tohoto souboru).

### Pravidla

- **Neměnit obsah existujících kapitol** (`*.qmd` v knize) z vlastní iniciativy, jen na pokyn autora nebo po jeho schválení. Potom upravit přímo kapitolu, a to jen v rozsahu zadání;
  ostatní nálezy vypsat.
- Nové texty ukládat do `_drafts/`, do knihy je přesouvá autor.
- Nespouštět `quarto publish` ani nic, co přepisuje existující soubory, bez výslovného pokynu.
- Necommitovat bez pokynu. Před větší změnou doporučit commit nebo větev.
- **Při každém commitu aktualizovat `TO_DO.md`:** v záhlaví „Stav k …“ nastavit dnešní datum a datum posledního commitu, odškrtnout hotové položky
  a doplnit nové. Dělá se ve stejném commitu.
- Po změně SCSS, `_quarto.yml` nebo OJS ověřit `quarto render` (bez nových chyb a varování).
- Nové soubory pojmenovávat ASCII `kebab-case` bez diakritiky a mezer (starší soubory zatím mají smíšené názvy).
- `00-matematika/` – část „Geometrické základy“, matematický blok (část na začátku knihy, `mat-00-…` až `mat-12-…`): vektory, matice, délka a úhel, kolmost a průměty,
  kvadratické formy, vlastní vektory, singulární rozklad, metriky a prostory funkcí. Statistické kapitoly se na něj pasivně odkazují.
  V této části se slovo „šipka“ používá jen v úvodu (`mat-00`), dále se píše **vektor** (šipka je jeho obrázek). Matice se píší v LaTeXu
  (`pmatrix`), vektory jako sloupce; v OJS výstupech pomůcky `mat()` a `vec()` z `assets/geomtex.js`, na plátně animací `kit.matrix`.
  Typografie symbolů je v `psani-kapitol.md`: vektory stojatě tučně malým písmem, matice stojatě tučně velkým, skaláry kurzívou; bázové vektory $\mathbf b_1,\mathbf b_2,\dots$, matice báze $\mathbf B$, koeficienty $c_1,c_2,\dots$.
  U animace s maticí nebo vektorem je vedle obrázku vypsaná matice a čísla vektorů.
- **Kapitoly mají prefix podle části** (v knize i v `_drafts/`): `mat-NN-…` matematika, `prst-NN-…` pravděpodobnost, `dskr-NN-…` deskriptivní statistika,
  `tst-NN-…` testování hypotéz a inference, `mod-NN-…` modely (regrese, GLM, path analysis). `NN` je pořadí v části,
  při vložení kapitoly se přečíslují následující (odkazy mezi kapitolami je třeba přepsat).

### OJS buňky (Observable JS v Quarto)

- Všechny `{ojs}` buňky stránky sdílejí jeden globální prostor: názvy proměnných musí být v kapitole unikátní.
- `Inputs`, `Plot` a `d3` jsou dostupné bez `import`.
- Šířku grafu brát z `width = columnWidth(Generators)` (jedna úvodní buňka kapitoly, `assets/anim.js`), ne z vestavěné `width` ani pevným číslem.
- Barvy nepsat napevno (hex): `import {C, gradient, plotStyle} from "../assets/jhrules.js"` (čte CSS proměnné `--jh-*`).
  Cesta je **relativní k souboru kapitoly** (kapitoly i `_drafts/` jsou o úroveň hlouběji); absolutní `/assets/…`
  Quarto odmítne. Import patří jen do jedné (první) OJS buňky kapitoly, jinak se `C` definuje víckrát.
  `assets/` se kopíruje do `_book` přes `project: resources:` v `_quarto.yml`.
  Nové kapitoly tak dělají; stávající kapitoly se zatím nemění.

### Barvy (styl JHRules)

- Úplná pravidla stylu: `docs_for_agents/jhrules/README.md` (čistý design, jedna akcentová barva, žádné rámečky, stíny ani přechody).
- **Jediný zdroj palety:** proměnné `$jh-*` v `hag_custom.scss`. Kopie jsou jen záložní hodnoty v `assets/jhrules.js`.
- Při změně palety upravit `hag_custom.scss`, `hag_dark.scss` a záložní hodnoty v `assets/jhrules.js`.
- Akcent (`accent`, okrová) jen na jednu věc na obrázek, jinak `primary` a šedé `context`. Varování `warning` (cihlová červená).
  V grafech jen modrá, šedá a akcent. Zelené, tmavě modré a červené odstíny jsou pro bloky v textu (viz `bloky-a-tmavy-rezim.md`).
- Kniha má světlý i tmavý režim, výchozí je **tmavý** (`hag_dark.scss`, přepínač pod logem). Změnu barev ověřit v obou.

### Prostředí

- Windows, PowerShell. Quarto je v PATH (`quarto render`).
- `git` nemusí být v PATH. Podle počítače: `C:\Program Files\Git\cmd\git.exe`, nebo
  `$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`.
- Kontrola vzhledu: `C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new --screenshot=…` nad stránkou z místního serveru (`python -m http.server`).
- API klíč je v `.env` (ignorovaný gitem) – nikdy ho nečíst, nevypisovat ani necommitovat.

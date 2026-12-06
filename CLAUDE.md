# CLAUDE.md

@docs_for_agents/AGENTS.md
@docs_for_agents/animace-konvence.md
@docs_for_agents/bloky-a-tmavy-rezim.md
@docs_for_agents/pisani-kapitol.md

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
  Texty knihy vykají (ne tykání). Nadpisy jen `##` (bez `###`), po nadpisu vždy text, ne callout; pravidla v `bloky-a-tmavy-rezim.md`.
  Jména osob v textu se píšou kapitálkami s roky v závorce: `[Jméno (1749–1827)]{.smallcaps}` (pomlčka mezi roky).
  Historické osobnosti jsou také v okraji (`::: {.column-margin .osobnost}`, portrét z `assets/portrety/`, jen volná licence);
  v textu vždy stojí věta, proč tam osoba je. Na každé stránce má být aspoň jedna.
- Rozcestníky s dlaždicemi: `index.qmd` (části knihy) a `intro.qmd` každé části (kapitoly) vkládají `_dlazdice.qmd`, které před renderem
  generuje `docs_for_agents/skripty/dlazdice.py` (`pre-render`). Soubory `_dlazdice.qmd` se ručně neupravují. Nová kapitola potřebuje
  `description:` (nebo větu v `POPISY` ve skriptu) a ikonu v `dlazdice_ikony.py`; nová část řádek v `CASTI`.
- `02-popisna-statistika/` – část „Popisná statistika“ (`dskr-01` až `dskr-11`, struktura a návaznosti v `docs_for_agents/dskr-struktura.md`).
  Společná data a pomůcky jsou v `assets/dskr.js` (včetně tlačítek `volba()` a popisků os `osa`), animace v `assets/scene-dskr.js`,
  `assets/scene-sfera.js` a `assets/scene-parove.js`. Kapitola `dskr-09-tvar-sfera` je rozšíření pro zájemce. Jinak platí totéž co u pravděpodobnosti.
- `_drafts/` – pracovní místo pro rozpracované texty (je prázdná, kromě `.gitkeep`; Quarto složky začínající `_` nerenderuje).
  Rozepsané kapitoly pravděpodobnosti `prst-09`, `10a`, `13` až `17` leží v `01-pravdepodobnost/` mimo `_quarto.yml`.
- `_archiv/` – odložený generátor kapitol (CrewAI), staré podklady a zálohy (včetně původních textů popisné statistiky v `puvodni-dskr/`). Nepoužívá se, nečíst a neupravovat bez pokynu
  (Quarto složku s `_` nerenderuje). Kniha se píše a ladí přímo s Claudem.
- `docs_for_agents/` – konvence pro Clauda (`animace-konvence.md`, `bloky-a-tmavy-rezim.md`, `pisani-kapitol.md`, `jhrules/README.md`),
  skripty pro portréty a ilustrace (`skripty/`)
  a vzorové OJS buňky `ojs_vzory.qmd` (prohlídka: `quarto preview` tohoto souboru).

### Pravidla

- **Neměnit obsah existujících kapitol** (`*.qmd` v knize). Věcné nálezy jen vypsat autorovi.
- Nové texty ukládat do `_drafts/`, do knihy je přesouvá autor.
- Nespouštět `quarto publish` ani nic, co přepisuje existující soubory, bez výslovného pokynu.
- Necommitovat bez pokynu. Před větší změnou doporučit commit nebo větev.
- Po změně SCSS, `_quarto.yml` nebo OJS ověřit `quarto render` (bez nových chyb a varování).
- Nové soubory pojmenovávat ASCII `kebab-case` bez diakritiky a mezer (starší soubory zatím mají smíšené názvy).
- `00-matematika/` – část „Geometrické základy“, matematický blok (část na začátku knihy, `mat-00-…` až `mat-12-…`): vektory, matice, délka a úhel, kolmost a průměty,
  kvadratické formy, vlastní vektory, singulární rozklad, metriky a prostory funkcí. Statistické kapitoly se na něj pasivně odkazují.
  V této části se slovo „šipka“ používá jen v úvodu (`mat-00`), dále se píše **vektor** (šipka je jeho obrázek). Matice se píší v LaTeXu
  (`pmatrix`), vektory jako sloupce; v OJS výstupech pomůcky `mat()` a `vec()` z `assets/geomtex.js`, na plátně animací `kit.matrix`.
  U animace s maticí nebo vektorem je vedle obrázku vypsaná matice a čísla vektorů.
- **Kapitoly mají prefix podle části** (v knize i v `_drafts/`): `mat-NN-…` matematika, `prst-NN-…` pravděpodobnost, `dskr-NN-…` deskriptivní statistika,
  `tst-NN-…` testování hypotéz a inference, `mod-NN-…` modely (regrese, GLM, path analysis). `NN` je pořadí v části,
  při vložení kapitoly se přečíslují následující (odkazy mezi kapitolami je třeba přepsat).

### OJS buňky (Observable JS v Quarto)

- Všechny `{ojs}` buňky stránky sdílejí jeden globální prostor: názvy proměnných musí být v kapitole unikátní.
- `Inputs`, `Plot` a `d3` jsou dostupné bez `import`.
- Šířku grafu brát z vestavěné proměnné `width`, ne pevným číslem.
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

### Geometrický pohled a úspora vzorců (poznávací znamení knihy)

- Kniha se jmenuje „pohledem geometra“ a to musí být vidět v **každé kapitole**: náhodné veličiny jsou vektory (směrodatná odchylka je délka,
  korelace kosinus úhlu, nekorelované veličiny jsou kolmé), regrese a podmíněný průměr jsou kolmé průměty, počet stupňů volnosti je počet rozměrů,
  rozdělení (hustoty) jsou vektory v prostoru funkcí s různými vzdálenostmi, kovarianční matice je metrika, Fisherova informace je metrika na parametrech.
  Podrobný slovník, pravidla a odkazy na vzorové kapitoly (`prst-10a-…`, `prst-16a-…` v `01-pravdepodobnost/`, zatím mimo `_quarto.yml`) jsou v `docs_for_agents/pisani-kapitol.md`.
- Geometrii je třeba **vidět**: vyprávěcí animace po scénách (`assets/scenes.js`, `scene-anova.js`, `scene-geom.js`, postup v `docs_for_agents/animace-konvence.md`)
  zapojit přímo do výkladu kapitoly (zdůvodňující odstavec před, shrnutí po), posuvníkové ukázky jsou hraní navíc. Nic nevkládat uměle: animace musí dávat smysl v toku kapitoly.
- Geometrie se vykládá **slovy a obrázkem** (ukázka, šipky, průměty), ne dalšími vzorci. Každý další vzorec odvádí pozornost od principu a zužuje okruh čtenářů.
  Zhruba: v kapitole nejvýše několik zobrazených vzorců (definice, hlavní věta), ostatní slovy nebo v rozbalovacím bloku „Pro zájemce“;
  v Klíčových poznatcích bez zbytečných symbolů.

### Prostředí

- Windows, PowerShell. Quarto je v PATH (`quarto render`).
- `git` není v PATH (autor používá GitHub Desktop); lze volat
  `$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`.
- API klíč je v `.env` (ignorovaný gitem) – nikdy ho nečíst, nevypisovat ani necommitovat.

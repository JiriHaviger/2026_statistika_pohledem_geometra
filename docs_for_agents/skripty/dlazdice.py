"""Vygeneruje rozcestníky s dlaždicemi z _quarto.yml a hlaviček kapitol.

Spouští se samo před každým renderem (project: pre-render v _quarto.yml), ručně:
    .venv\\Scripts\\python.exe -I docs_for_agents/skripty/dlazdice.py

Výstupy (soubory s _ Quarto samostatně nerenderuje, vkládají se přes {{< include >}}):
    _dlazdice.qmd           hlavní rozcestník částí knihy (index.qmd)
    <část>/_dlazdice.qmd    dlaždice kapitol jedné části (intro.qmd té části)

Dlaždice kapitoly bere z hlavičky `title:` a `description:` (jedna věta). Když `description:` chybí,
použije se věta ze slovníku POPISY. Ikony jsou v dlazdice_ikony.py (klíč je název souboru).
"""
import html
import importlib.util
import re
from pathlib import Path

root = Path(__file__).resolve().parents[2]

# ikony jsou ve vedlejším souboru (při spuštění s -I se složka skriptu do cesty nepřidává)
spec = importlib.util.spec_from_file_location("dlazdice_ikony", Path(__file__).with_name("dlazdice_ikony.py"))
ikony = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ikony)

# části knihy v pořadí na rozcestníku: (složka v _quarto.yml nebo None, název, věta, klíč ikony)
# název a věta u hotových částí se berou z hlavičky intro.qmd; připravované části mají jen tyto texty
CASTI = [
    ("00-matematika", None, None, "cast-matematika"),
    ("01-pravdepodobnost", None, None, "cast-pravdepodobnost"),
    (None, "Popisná statistika", "Jak data shrnout čísly a obrázky.", "cast-popisna"),
    (None, "Inferenční statistika", "Co lze z výběru říct o celku: odhady a testování hypotéz.", "cast-inference"),
    (None, "Regresní modely", "Jak jednu veličinu vysvětlit pomocí jiných.", "cast-regrese"),
    (None, "Vícerozměrné metody", "Jak mnoho veličin shrnout do několika směrů: hlavní komponenty a faktory.", "cast-vicerozmerne"),
]

# náhradní věty pro kapitoly, které nemají `description:` v hlavičce
POPISY = {
    "prst-01-klasicka-prst": "Pravděpodobnost spočtená z možností a pravděpodobnost odhadnutá z pokusů.",
    "prst-02-pravidla": "Jak skládat jevy: nebo, a zároveň, za podmínky.",
    "prst-03-typy-promennych": "Co lze s údajem dělat podle toho, jak byl změřen.",
    "prst-04-rozdeleni-diskretni-veliciny": "Pravděpodobnostní a distribuční funkce.",
    "prst-05-diskretni": "Počty úspěchů, čekání na úspěch a vzácné události.",
    "prst-06-spojita-rozdeleni": "Pravděpodobnost jako plocha pod křivkou.",
    "prst-07-spojita-typicka": "Rovnoměrné, exponenciální a normální rozdělení.",
    "prst-08-dve-veliciny": "Dvě veličiny najednou a síla jejich lineární souvislosti.",
    "prst-10-linearni-kombinace-dvou": "Co se stane s průměrem a rozptylem, když veličiny sčítáme a vážíme.",
    "prst-11-soucty-a-prumery": "Proč průměr z mnoha pozorování kolísá méně.",
    "prst-12-limitni-vety": "Zákon velkých čísel a centrální limitní věta.",
}


def read(path):
    return (root / path).read_text(encoding="utf-8").replace("\r\n", "\n")


def header(path):
    """Vrátí (title, description) z YAML hlavičky souboru."""
    m = re.match(r"---\n(.*?)\n---", read(path), re.S)
    head = m.group(1) if m else ""

    def get(key):
        f = re.search(r"^" + key + r':\s*"?(.*?)"?\s*$', head, re.M)
        return f.group(1).replace('\\"', '"') if f else ""

    return get("title"), get("description")


def karta(href, cislo, titulek, popis, klic, pata=""):
    """Jedna dlaždice: barevná hlavička s názvem, tělo s ikonou a větou. Bez href je to připravovaná část."""
    kod = ikony.IKONY.get(klic)
    if not kod:
        print("bez ikony:", klic)
    svg = '<svg class="dlazdice-ikona" viewBox="0 0 120 56" aria-hidden="true">%s</svg>' % kod if kod else ""
    znacka = "a" if href else "div"
    atribut = ' href="%s"' % href if href else ""
    trida = "dlazdice-karta" if href else "dlazdice-karta dlazdice-pripravuje"
    return ('<%s class="%s"%s><span class="dlazdice-hlava">%s<span class="dlazdice-titulek">%s</span></span>'
            '<span class="dlazdice-telo">%s<span class="dlazdice-popis">%s</span>%s</span></%s>'
            % (znacka, trida, atribut,
               '<span class="dlazdice-cislo">%d</span>' % cislo if cislo else "",
               html.escape(titulek), svg, html.escape(popis),
               '<span class="dlazdice-pata">%s</span>' % pata if pata else "", znacka))


def zapis(path, karty, trida):
    """Zapíše soubor jen při změně (jinak by náhled Quarto zbytečně překresloval)."""
    obsah = '```{=html}\n<div class="dlazdice %s">\n%s\n</div>\n```\n' % (trida, "\n".join(karty))
    cil = root / path
    if not cil.exists() or cil.read_text(encoding="utf-8") != obsah:
        cil.write_text(obsah, encoding="utf-8", newline="\n")


# kapitoly jednotlivých částí ze seznamu book.chapters; číslování je průběžné jako v postranním panelu
kapitoly = {}
cislo = 0
cisla = {}
yml = read("_quarto.yml")
for m in re.finditer(r"^    - part: (\S+)[^\n]*\n      chapters:\n((?:        - \S+\n)+)", yml, re.M):
    slozka = m.group(1).split("/")[0]
    kapitoly[slozka] = re.findall(r"- (\S+)", m.group(2))
    for ch in kapitoly[slozka]:
        cislo += 1
        cisla[ch] = cislo

# dlaždice kapitol pro úvodní stránku každé části
for slozka, seznam in kapitoly.items():
    karty = []
    for ch in seznam:
        stem = Path(ch).stem
        titulek, popis = header(ch)
        karty.append(karta(Path(ch).with_suffix(".html").name, cisla[ch], titulek, popis or POPISY.get(stem, ""), stem))
    zapis(slozka + "/_dlazdice.qmd", karty, "dlazdice-kapitoly")

# hlavní rozcestník částí
karty = []
for slozka, titulek, popis, klic in CASTI:
    if slozka:
        titulek, popis = header(slozka + "/intro.qmd")
        n = len(kapitoly[slozka])
        slovo = "kapitola" if n == 1 else "kapitoly" if n < 5 else "kapitol"
        karty.append(karta(slozka + "/intro.html", 0, titulek, popis, klic, "%d %s" % (n, slovo)))
    else:
        karty.append(karta("", 0, titulek, popis, klic, "připravuje se"))
zapis("_dlazdice.qmd", karty, "dlazdice-casti")
print("dlazdice: hotovo")

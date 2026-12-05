"""Jednoduché čárové ikony pro dlaždice (viewBox 0 0 120 56), klíč je název souboru kapitoly bez přípony.

Styl: tenké čáry, barvy z CSS tříd v hag_custom.scss (i-l text, i-m šedá, i-a akcent, i-af akcentová výplň,
i-tf výplň textovou barvou). Na každé ikoně je akcent nejvýše na jedné věci.
"""
import math


def sip(x1, y1, x2, y2, cls="i-l"):
    """Úsečka s hrotem (v knize je vektor, v obrázku šipka)."""
    ang = math.atan2(y2 - y1, x2 - x1)
    bx, by = x2 - 7 * math.cos(ang), y2 - 7 * math.sin(ang)
    px, py = 3.2 * math.sin(ang), -3.2 * math.cos(ang)
    return ('<line class="%s" x1="%g" y1="%g" x2="%g" y2="%g"/>'
            '<polygon class="%s i-af" points="%g,%g %g,%g %g,%g"/>'
            % (cls, x1, y1, bx, by, cls, x2, y2, bx + px, by + py, bx - px, by - py))


def osy():
    return '<line class="i-m" x1="14" y1="48" x2="108" y2="48"/><line class="i-m" x1="14" y1="48" x2="14" y2="6"/>'


def cara(d, cls="i-l"):
    return '<path class="%s" d="%s"/>' % (cls, d)


def bod(x, y, cls="i-tf", r=2.4):
    return '<circle class="%s" cx="%g" cy="%g" r="%g"/>' % (cls, x, y, r)


zvon = "M10 48 C35 48 45 8 60 8 C75 8 85 48 110 48"

IKONY = {
    # ---- matematika ----
    "mat-00-uvod": osy() + sip(14, 48, 88, 18, "i-a"),
    "mat-01-vektory-linearni-kombinace":
        sip(20, 46, 70, 40, "i-l") + sip(20, 46, 42, 14, "i-l")
        + '<line class="i-m" stroke-dasharray="3 3" x1="70" y1="40" x2="92" y2="8"/>'
        + '<line class="i-m" stroke-dasharray="3 3" x1="42" y1="14" x2="92" y2="8"/>' + sip(20, 46, 92, 8, "i-a"),
    "mat-02-zavislost-baze-dimenze":
        '<line class="i-m" x1="8" y1="52" x2="100" y2="6"/>' + sip(20, 46, 52, 30, "i-l") + sip(20, 46, 82, 15, "i-a")
        + sip(20, 46, 36, 8, "i-l"),
    "mat-03-matice-zobrazeni":
        '<polygon class="i-m" points="18,48 44,48 44,22 18,22"/>'
        + '<polygon class="i-a" points="64,48 94,42 108,14 78,20"/>',
    "mat-04-delka-skalarni-soucin-uhel":
        sip(25, 46, 100, 46, "i-l") + sip(25, 46, 70, 12, "i-l") + cara("M51 46 A26 26 0 0 0 45.8 30.4", "i-a"),
    "mat-05-kolmost-prumet-na-primku":
        '<line class="i-l" x1="10" y1="48" x2="110" y2="20"/>'
        + '<line class="i-a" stroke-dasharray="3 3" x1="70" y1="10" x2="75.5" y2="29.7"/>'
        + bod(70, 10) + cara("M72.7 24.2 L78.4 25.8 L79.2 22.9", "i-m"),
    "mat-06-prumet-do-podprostoru":
        '<polygon class="i-m" points="15,44 75,44 105,26 45,26"/>'
        + '<line class="i-a" stroke-dasharray="3 3" x1="72" y1="6" x2="72" y2="36"/>' + bod(72, 6) + bod(72, 36, "i-tf", 2),
    "mat-07-gramova-matice-kvadraticke-formy":
        '<line class="i-m" x1="14" y1="28" x2="106" y2="28"/><line class="i-m" x1="60" y1="4" x2="60" y2="52"/>'
        + '<ellipse class="i-a" cx="60" cy="28" rx="40" ry="15" transform="rotate(-25 60 28)"/>',
    "mat-08-vlastni-vektory":
        '<ellipse class="i-m" cx="60" cy="28" rx="40" ry="15" transform="rotate(-25 60 28)"/>'
        + '<line class="i-a" x1="25.6" y1="44.1" x2="94.4" y2="11.9"/><line class="i-l" x1="53.2" y1="13.5" x2="66.8" y2="42.5"/>',
    "mat-09-svd-nizka-hodnost":
        '<rect class="i-m" x="20" y="38" width="80" height="9"/><rect class="i-m" x="20" y="24" width="50" height="9"/>'
        '<rect class="i-a" x="20" y="10" width="26" height="9"/>',
    "mat-10-normy-metriky":
        '<polygon class="i-m" points="60,6 82,28 60,50 38,28"/><rect class="i-m" x="38" y="6" width="44" height="44"/>'
        '<circle class="i-a" cx="60" cy="28" r="22"/>',
    "mat-11-prostory-funkci":
        cara("M10 40 C30 4 50 4 60 28 S90 52 110 16", "i-l") + cara("M10 30 C35 36 55 14 70 30 S95 40 110 34", "i-a"),
    "mat-12-vzdalenost-rozdeleni":
        cara("M8 48 C28 48 38 8 53 8 S78 48 98 48", "i-l") + cara("M24 48 C44 48 54 14 69 14 S94 48 114 48", "i-a"),
    # ---- pravděpodobnost ----
    "prst-01-klasicka-prst":
        '<rect class="i-l" x="40" y="8" width="40" height="40" rx="7"/>'
        + bod(52, 20) + bod(68, 20) + bod(52, 36) + bod(68, 36) + bod(60, 28, "i-af", 2.6),
    "prst-02-pravidla":
        '<circle class="i-m" cx="48" cy="28" r="20"/><circle class="i-m" cx="72" cy="28" r="20"/>'
        '<path class="i-a i-af2" d="M60 12 A20 20 0 0 1 60 44 A20 20 0 0 1 60 12 Z"/>',
    "prst-03-typy-promennych":
        bod(18, 14, "i-m") + bod(18, 28, "i-m") + bod(18, 42, "i-m")
        + '<rect class="i-l" x="48" y="34" width="9" height="14"/><rect class="i-l" x="60" y="24" width="9" height="24"/>'
        '<rect class="i-l" x="72" y="12" width="9" height="36"/>'
        + '<line class="i-a" x1="92" y1="28" x2="114" y2="28"/>'
        + "".join('<line class="i-a" x1="%d" y1="24" x2="%d" y2="32"/>' % (x, x) for x in (94, 102, 110)),
    "prst-04-rozdeleni-diskretni-veliciny":
        osy() + "".join('<rect class="i-%s" x="%d" y="%d" width="10" height="%d"/>' % ("a" if i == 2 else "l", 22 + i * 14, 48 - h, h)
                        for i, h in enumerate([14, 24, 36, 28, 16, 8])),
    "prst-05-diskretni":
        osy() + "".join('<rect class="i-l" x="%d" y="%d" width="12" height="%d"/>' % (22 + i * 17, 48 - h, h)
                        for i, h in enumerate([34, 38, 26, 14, 6]))
        + '<polyline class="i-a" points="28,14 45,10 62,22 79,34 96,42"/>',
    "prst-06-spojita-rozdeleni":
        '<path class="i-a i-af2" d="M48 48 C52 30 55 8 60 8 C65 8 68 30 74 48 Z"/>' + cara(zvon, "i-l")
        + '<line class="i-m" x1="8" y1="48" x2="112" y2="48"/>',
    "prst-07-spojita-typicka":
        cara(zvon, "i-m") + cara("M12 8 C28 40 55 46 110 48", "i-a") + '<line class="i-m" x1="8" y1="48" x2="112" y2="48"/>',
    "prst-08-dve-veliciny":
        osy() + "".join(bod(x, y, "i-tf", 2) for x, y in [(26, 40), (36, 34), (42, 38), (54, 28), (62, 30), (70, 20), (80, 24), (92, 14), (98, 18)])
        + '<line class="i-a" x1="20" y1="44" x2="104" y2="12"/>',
    "prst-10-linearni-kombinace-dvou":
        cara("M22 48 C32 48 36 14 40 14 S48 48 58 48", "i-m") + cara("M62 48 C72 48 76 14 80 14 S88 48 98 48", "i-m")
        + cara("M8 48 C35 48 45 26 60 26 S85 48 112 48", "i-a"),
    "prst-11-soucty-a-prumery":
        cara("M10 48 C40 48 45 34 60 34 S80 48 110 48", "i-m") + cara("M25 48 C45 48 50 20 60 20 S75 48 95 48", "i-m")
        + cara("M42 48 C54 48 56 6 60 6 S66 48 78 48", "i-a"),
    "prst-12-limitni-vety":
        '<line class="i-a" stroke-dasharray="4 3" x1="8" y1="28" x2="112" y2="28"/>'
        '<polyline class="i-l" points="10,8 25,48 40,14 55,42 70,20 85,35 100,25 112,29"/>',
}

# ---- části knihy (hlavní rozcestník) ----
IKONY.update({
    "cast-matematika": IKONY["mat-01-vektory-linearni-kombinace"],
    "cast-pravdepodobnost": IKONY["prst-01-klasicka-prst"],
    "cast-popisna":
        osy() + "".join('<rect class="i-l" x="%d" y="%d" width="11" height="%d"/>' % (22 + i * 15, 48 - h, h)
                        for i, h in enumerate([12, 22, 36, 26, 14]))
        + '<line class="i-a" x1="57.5" y1="4" x2="57.5" y2="52"/>',
    "cast-inference":
        cara(zvon, "i-l") + '<path class="i-a i-af2" d="M86 41 C94 47 100 48 110 48 L86 48 Z"/>'
        + '<line class="i-m" x1="8" y1="48" x2="112" y2="48"/>',
    "cast-regrese": IKONY["prst-08-dve-veliciny"],
    "cast-vicerozmerne": IKONY["mat-08-vlastni-vektory"],
})

# ---- popisná statistika ----
_schody = "M10 48 H28 V38 H46 V26 H64 V18 H82 V10 H110"
IKONY.update({
    "dskr-01-tabulka-cetnosti": IKONY["cast-popisna"],
    "dskr-02-distribucni-funkce": osy() + cara(_schody, "i-a"),
    "dskr-03-kvantily":
        '<line class="i-l" x1="14" y1="28" x2="36" y2="28"/><line class="i-l" x1="76" y1="28" x2="92" y2="28"/>'
        '<rect class="i-l" x="36" y="14" width="40" height="28"/><line class="i-l" x1="52" y1="14" x2="52" y2="42"/>' + bod(108, 28, "i-af", 3),
    "dskr-04-tridy-histogram":
        osy() + '<path class="i-m" d="M14 48 H30 V34 H46 V14 H62 V24 H78 V38 H106 V48"/>' + cara("M14 48 L30 42 L46 28 L62 18 L78 12 L106 8", "i-a"),
    "dskr-05-prumer":
        '<line class="i-l" x1="10" y1="28" x2="110" y2="28"/>' + bod(24, 21) + bod(36, 21) + bod(46, 21) + bod(98, 21)
        + '<polygon class="i-a i-af2" points="51,30 43,46 59,46"/>',
    "dskr-06-rozptyl":
        cara("M24 48 L96 12", "i-m") + sip(24, 48, 76, 22, "i-m") + sip(76, 22, 67, 4, "i-a") + sip(24, 48, 67, 4, "i-l")
        + cara("M69.7 25.1 L66.6 18.8 L72.9 15.7", "i-m"),
    "dskr-07-prepocty":
        cara("M8 46 C22 46 26 16 34 16 S46 46 60 46", "i-m") + cara("M50 46 C70 46 74 16 84 16 S98 46 114 46", "i-l") + sip(36, 8, 80, 8, "i-a"),
    "dskr-08-tvar": cara("M10 48 C20 48 22 8 34 8 C50 8 52 42 110 46", "i-a") + '<line class="i-m" x1="8" y1="48" x2="112" y2="48"/>',
    "dskr-09-tvar-sfera":
        '<circle class="i-l" cx="60" cy="28" r="23"/><ellipse class="i-m" cx="60" cy="28" rx="23" ry="8"/>'
        '<ellipse class="i-m" cx="60" cy="28" rx="9" ry="23"/>' + bod(73, 17, "i-af", 4),
    "dskr-10-dva-soubory":
        osy() + cara("M14 48 H34 V36 H54 V22 H74 V12 H108", "i-l") + cara("M14 48 H26 V28 H62 V24 H86 V12 H108", "i-a"),
    "dskr-11-rozklad-rozptylu":
        '<polygon class="i-l" points="24,46 96,46 96,10"/><path class="i-m" d="M88 46 V38 H96"/><line class="i-a" x1="24" y1="46" x2="96" y2="10"/>',
})

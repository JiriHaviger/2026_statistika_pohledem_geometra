# TO DO: Statistika pohledem geometra

Stav k 30. 12. 2026 (poslední commit 18. 12. 2026). Hotové položky odškrtnout `[x]`, po dokončení celé sekce smazat.

Značky: **(domluveno)** = rozhodl autor nebo to plyne z pokynů, **(návrh)** = navrhl Claude, čeká na rozhodnutí.

## Kde kniha je

| Část | V knize | Rozepsáno mimo knihu |
|:---|:---|:---|
| Geometrické základy | 13 kapitol (`mat-00` až `mat-12`) | 1 draft |
| Pravděpodobnost | 11 kapitol (`prst-01` až `prst-08`, `prst-10` až `prst-12`) | 10 draftů |
| Popisná statistika | 11 kapitol (`dskr-01` až `dskr-11`), hotová podle návrhu struktury | nic |
| Inferenční statistika | nic, na rozcestníku „připravuje se“ | 3 drafty |
| Regresní modely | nic, na rozcestníku „připravuje se“ | nic |
| Vícerozměrné metody | nic, na rozcestníku „připravuje se“ | nic |

## 0. Nejdřív (rozpracováno 18. 12. 2026)

- [ ] **Zkontrolovat kapitoly `mat-06` až `mat-12`** po změně typografie (vektory a matice tučně, matice báze **B**, bázové vektory $\mathbf b_j$, koeficienty $c_j$). Autor ještě nečetl ani `mat-06`. Zvlášť v prohlížeči: obě animace v `mat-06` (`projDraw`, `blokDraw`: překryvy, vzorec dole, šířka u variant se třemi sloupci), animace v `mat-07` až `mat-12`.
- [ ] Ověřit, že `quarto render` projde bez chyb a varování (naposledy hlásil `os error 5` u `site_libs`).
- [ ] Potom teprve ostatní body níže.
- Odloženo do regresních kapitol (`mod-*`), kde se bude na `mat-06` odkazovat: vícerozměrná (multilineární) regrese, značení $\beta_j$, případně Frisch–Waugh–Lovell a vážená regrese jako projekce.

## 1. Projít a zařadit hotové drafty

Oba drafty jsou napsané, čeká se na autorovo čtení a na kontrolu v prohlížeči.

- [ ] `_drafts/mat-10-pseudoinverze-jeden-vzorec.qmd`: průměr, regrese a ANOVA jedním vzorcem $\mathbf B^+\mathbf y$.
  - [ ] Zkontrolovat v prohlížeči novou animaci (`assets/scene-pinv.js`) a ukázku s tažením bodů.
  - [ ] Zařadit za `mat-09` **(zařazení do matematiky domluveno)**. Dnešní `mat-10` až `mat-12` se přečíslují na 11 až 13, včetně odkazů a ikon.
  - [ ] Kapitola odkazuje na `prst-14`, která v knize zatím není. Zařadit ji dřív, nebo odkaz dočasně vynechat.
- [ ] `_drafts/prst-08-tvar-rozdeleni.qmd`: mapa tvarů a Pearsonův systém.
  - [ ] Dočíst text. Ukázka už je po připomínkách upravená.
  - [ ] Zařadit za `prst-07` **(návrh)**. Znamená to přečíslovat `prst-08` a další; druhá možnost je těsně před limitní věty.

## 2. Dokončit pravděpodobnost

Část v knize končí kapitolou `prst-12` (limitní věty). Další kapitoly leží v `_drafts/` (přesunuty 15. 12. 2026). Mají text, ukázky, kvíz i Klíčové poznatky.

Čísla jsou volná, stačí projít a zapojit:

- [ ] `prst-09` podmíněné rozdělení a regresní funkce
- [ ] `prst-13` kovarianční matice a vícerozměrné normální rozdělení
- [ ] `prst-14` rozdělení chí-kvadrát, t a F (potřebuje ji inference)
- [ ] `prst-15` výběrová rozdělení a vlastnosti odhadů (potřebuje ji inference)
- [ ] `prst-16` věrohodnost a odhad
- [ ] `prst-17` šance, logit a exponenciální rodina (základ pro zobecněné lineární modely)

Nejdřív rozhodnout, jestli a kam patří:

- [ ] `prst-0315` proč se odchylky umocňují: téma se překrývá s `dskr-06` (rozptyl).
- [ ] `prst-10a` náhodné veličiny jako vektory: plánovaná za `prst-10`. Ověřit překryv s `mat-04` až `mat-06` a `mat-11`.
- [ ] `prst-16a` vzdálenost mezi rozděleními: plánovaná za `prst-16`. Ověřit překryv s `mat-11` a `mat-12`.

Při zapojení každé kapitoly:

- [ ] smazat řádek „Draft k posouzení“ a blok `format:` z hlavičky,
- [ ] doplnit `description:` a ikonu v `docs_for_agents/skripty/dlazdice_ikony.py`,
- [ ] přesunout soubor z `_drafts/` do `01-pravdepodobnost/`, přidat do `_quarto.yml`, opravit odkazy, spustit `quarto render` a projít ve světlém i tmavém režimu.

## 3. Inferenční statistika (nová část)

- [ ] Projít drafty `tst-01` (logika testu), `tst-02` (interval spolehlivosti) a `tst-03` (jedna střední hodnota a podíl).
- [ ] `tst-02`: doplnit historickou osobnost a geometrický odstavec, obojí v ní chybí.
- [ ] Sepsat strukturu celé části, podobně jako `docs_for_agents/dskr-struktura.md`.
- [ ] Další kapitoly **(návrh; témata, na která kniha už odkazuje jako na inferenci)**:
  - [ ] t-test pro dva nezávislé výběry (navazuje na `dskr-10`)
  - [ ] párový t-test (navazuje na `dskr-11`)
  - [ ] analýza rozptylu a poměr F (navazuje na `dskr-10` a draft o pseudoinverzi)
  - [ ] chí-kvadrát test nezávislosti
  - [ ] test korelace
- [ ] Založit složku části s `intro.qmd` a `_metadata.yml`, upravit `_quarto.yml` a řádek v `CASTI` (`dlazdice.py`).

## 4. Později

- [ ] Regresní modely (`mod-NN`): regrese, zobecněné lineární modely, path analysis.
- [ ] Vícerozměrné metody: hlavní komponenty a faktory.
- [ ] Rozhodnout, co s `03-datova-veda/` (jen zástupný `index.qmd`, v knize není).

## 5. Drobnosti a úklid

- [x] Úpravy části Geometrické základy (15. 12. 2026): „Jedna data, dva pohledy“ přesunuto do `mat-00`, důležitá čísla vpravo od obrázku ve všech ukázkách (`cisla()` v `geomtex.js`), obsah rovnoběžníku v `mat-02`, SVD po vrstvách na malé matici v `mat-09`, matice metrik a ukázka „Metrika zapsaná maticí“ v `mat-10`, animace „Vektory a funkce vedle sebe“ v `mat-11`, osobnosti Penrose, Mahalanobis, Hellinger, Kullback a Leibler.
- [x] `prst-10` a úvod `mat-00`: doplněna historická osobnost do okraje, `prst-01` má jméno s roky (audit A2, A3, 15. 12. 2026).
- [x] `git stash` (z dřívějšího počítače) obsahoval jen opravu patičky v `index.qmd` („plotly“ → „OJS“). Patička už v `index.qmd` není, takže nebylo co přenášet; stash smazán (30. 12. 2026).
- [x] Geometrický oddíl s ukázkou přidán do `prst-01`, `02`, `03`, `06`, `07` a zmínka v `01-pravdepodobnost/intro.qmd` (audit B3, 15. 12. 2026).
- [x] Audit kapitol: doplněny rezervy výšky (`rez-…`) u samostatných ukázek v `prst-01` až `prst-05` (15. 12. 2026), soubor s auditem smazán.
- [x] Jazyková revize (30. 12. 2026): zrušeno „v této knize“ a hovorové obraty („vlastně“, „prostě“, „pořád“, „hodně“ aj.) v `00-matematika/`, `01-pravdepodobnost/` a `02-popisna-statistika/`. Nechány „jak moc“ a „skočí“ (rozhodnout případně později).
- [x] Terminologie vektoru $\mathbf e$ (30. 12. 2026): „zbytek“ zrušen v celé knize; v matematice vektor projekce, v popisné statistice vektor odchylek, v regresi reziduum, „chyba“ smí zůstat (pravidlo v `psani-kapitol.md`). `mat-06`: soustava zarovnaných rovnic s komentáři, vektor $\mathbf y$ v animaci prodloužen, `\text{}` v MathJaxu písmem stránky (`assets/mathjax-config.html`). **Zkontrolovat v prohlížeči** (soustava rovnic v `mat-06`, animace `mat-06`, nové popisky ve všech ukázkách).
- [x] Sturges v `dskr-04`: roky 1882–1958 doplněny do textu i karty v okraji (30. 12. 2026).
- [ ] Ukázky, kde jsou posuvníky a graf v jedné buňce, rezervu výšky nemají. Rezerva by se použila i na prázdné výstupy, řešením je rozdělit buňku na posuvníky a graf. Jsou to čtyři buňky: `prst-04` (bod `t` u CDF kostky), `prst-05` (binomické `n`, `π`; geometrické `π`; hypergeometrické `N`, `M`, `n`). V `prst-03` už je vše v pořádku.
- [x] Smazat staré HTML náhledy v `_drafts/` (15. 12. 2026).
- [x] `CLAUDE.md`: opravit větu, že `_drafts/` je prázdná (15. 12. 2026).

## Doporučené pořadí (návrh)

1. Zapojit `prst-09` a `prst-13` až `prst-16`: jsou nejblíž dokončení a inference na nich stojí.
2. Zařadit oba drafty z bodu 1 (s přečíslováním najednou).
3. Dopsat inferenční statistiku.
4. Regrese a vícerozměrné metody.

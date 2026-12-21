# BH Group — klikací prototyp centrálního webu developera

Nový návrh webu BH Group postavený na struktuře šablony **Brave Development**
(IMPnet, <https://demo.bravedevelopment.cz/>) a naplněný grafikou a obsahem
BH Group (současný návrh: <https://bh-group.imptest.cz/>).

## Stránky

| Soubor | Obsah |
|---|---|
| `index.html` | Úvod — video v hero, rychlé vyhledávání, ukazatele, projekty s filtrem lokality, Vila Aura, hodnoty, investice, aktuality, formulář |
| `projekty.html` | Přehled projektů, mapa projektů, časté dotazy |
| `vila-aura.html` | Detail projektu — interaktivní výběr podlaží na vizualizaci, tabulka bytů (filtr, řazení), detail bytu, galerie s lightboxem, standardy, lokalita s mapou, platební harmonogram |
| `pro-investory.html` | Ukazatele, postup, formy investice, portfolio |
| `o-nas.html` | Činnost, slovo zakladatelů, výhody, tým |
| `aktuality.html` + `aktuality/*.html` | Výpis s filtrem kategorií a detail článku |
| `kontakty.html` | Kontakty, mapa, kontaktní osoby |

Ze šablony převzato: hlavička s CTA a offcanvas menu, skrývání hlavičky při
scrollu, video hero s rychlým vyhledáváním, sekce „eyebrow + titulek“, karty,
interaktivní vizualizace domu, výpis jednotek se stavy, galerie, lokalita,
vícekrokový formulář nad patičkou, mobilní lišta s CTA.

Vizuál BH Group: grafit + zlato z loga, display písmo Cormorant Garamond,
text Poppins (písmo šablony).

## Co je ilustrativní

Prototyp nic neodesílá (formulář končí poděkováním). Ceny a dispozice bytů
Vily Aury jsou převzaté ze současného návrhu, rozdělení do podlaží, venkovní
plochy, půdorysy, vzdálenosti v lokalitě, kontaktní údaje a texty článků jsou
zástupné. Polohy projektů na mapě jsou orientační.

## Úpravy

```bash
node src/build.mjs        # přegeneruje HTML do public/ (data a šablony stránek jsou v build.mjs)
node src/serve.mjs 5330   # náhled na http://localhost:5330/
```

Styly: `public/assets/css/site.css`, chování: `public/assets/js/site.js`.
Mapy používají Leaflet a podklad OpenStreetMap.

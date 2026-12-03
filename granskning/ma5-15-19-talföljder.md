# Ma5 27 – talföljder, lektion 15–19: källkarta före implementation

Status: källanalys, utkast. Underlag: de fem uppladdade original-PDF:erna daterade 260302, 260303, 260304, 260306, 260309 och motsvarande transkriberingar 240304, 240306, 240307, 240308, 240311. Filmerna själva har inte granskats; läraren har godkänt att Codex gör filmjämförelsen efter publicering. Övriga krav kvarstår. Endast undervisningstillfällen; bedömningsmaterial publiceras inte. Alla uppgifter på minst 3 av 5 nivåer. Nedan planerade bildnummer, B = bevaras, D = didaktiskt förbättrad, K = rättelse, E = ej verifierad. Kartan ska jämföras med faktisk elevversion innan godkännande.

| Lektion | Bild | Källmoment | Plan |
|---|---:|---|---|
| 15 | 1 | Fysisk Hanoi-demo, tre pinnar, en bricka åt gången, aldrig större på mindre; 1, 2, 3, 4 brickor, jämnt/udda första drag | D: fysisk demo + spel, förutsäg först |
| 15 | 2 | Antal minsta drag 1,3,7,15,31; N=2^n−1, Chalmers-länk, första element | B/D: tabell efter försök, tre mål |
| 15 | 3 | Ändlig/oändlig följd, trappa/naturliga tal, kvadrattalen a₁=1 till a₁₀=100, aₙ=n², n=1…10 | B |
| 15 | 4 | Fibonacci a₁=a₂=1, aₙ=aₙ₋₁+aₙ₋₂ för n≥3 | B |
| 15 | 5 | 2,3,5: 7 (primtal), 8 (differenser), 9 (2^(n−1)+1 med fyra insättningar); ej entydigt | B/K: även fler ändliga givna termer räcker inte generellt |
| 15 | 6 | Tandpetarfilm, 250 tandpetare som framtida summafråga; rad 1,2,3,4,5 har 3,6,9,12,15; små trianglar per rad 1,3,5… | B/D: radmodell; exakt länk |
| 15 | 7 | Rekursion a₁=3, aₙ=aₙ₋₁+3, n≥2; sluten aₙ=a₁+(n−1)d =3+(n−1)·3=3+3n−3=3n, n−1 övergångar | B/D |
| 15 | 8 | Korvreklam; kvinna 2,4,6,8, aₙ=2n; man 1,3,5,7, aₙ=1+(n−1)·2=2n−1; 35:e beställningen hypotetiskt | B/D |
| 15 | 9 | Korvar 1–8 i omvända rader, 8·9/2=36; Gauss 1–100 som övergång | B/D |
| 15 | 10–11 | NOKflex 2201–2215; räkna trappsteg från bottenplan (transkribering); tre individuella mål | B |
| 16 | 1–2 | Återkalla rekursion och explicit/sluten form, kvadrattal; Fibonacci; PDF-anteckning a₁=1, aₙ₊₁=aₙ+2 | B |
| 16 | 3 | a₁=4, aₙ₊₁=aₙ+3; a₂=7, a₃=10, a₄=13, a₅=16; aₙ=3n+1 | B/D |
| 16 | 4 | 5!, 6!=6·5!, n!=n·(n−1)!; a₁=1, aₙ=n·aₙ₋₁, n≥2; 1,2,6,24; 0! och index | B |
| 16 | 5 | a₁=1, aₙ₊₁=(aₙ)²+1, n≥1; a₂=2,a₃=5,a₄=26; jämför aₙ=n² och användning av kalkylblad | B/D |
| 16 | 6 | Triangeltal 1,3,6,10,15,21; prickfigur, aₙ₊₁=aₙ+n+1 alternativ aₙ=aₙ₋₁+n, start 1 | B/D |
| 16 | 7 | Fibonacci kaninpar, modellantaganden, två startvärden, historisk bakgrund enligt PDF | B/D; historisk datering behöver separat kontroll |
| 16 | 8–9 | NOKflex 2216–2234; tre individuella kontroller | B |
| 17 | 1–2 | Differens konstant; 2,5,8,11; d=aₙ₊₁−aₙ; aₙ=a₁+(n−1)d | B/D |
| 17 | 3–4 | sₙ=n(a₁+aₙ)/2; Gauss par 1+100, 2+99, 50+51; aₙ=1+(n−1)·1=n; sigma, 100·101/2=5050 | B/D |
| 17 | 5–6 | 2235 b: a₁=45, d=10, n=20, a₂₀=45+(20−1)·10=45+190=235, även 35+10n (film); c: s₂₀=20(45+235)/2=10·280=2800 | B |
| 17 | 7–8 | NOKflex 2235–2246; tre mål | B |
| 18 | 1–2 | 2,4,8…512; a₁=2, k=aₙ₊₁/aₙ=aₙ/aₙ₋₁=2; aₙ=a₁·k^(n−1), antal multiplikationer | B/D |
| 18 | 3 | a₁=8,k=3,a₅=8·3⁴=648 | B |
| 18 | 4 | a₁=5,a₇=320; 320=5k⁶, k⁶=64, k=±2 | B/K: sjätteroten själv är positiv; ekvationen två reella rötter |
| 18 | 5 | Geometrisk summa med sigma, a₁(kⁿ−1)/(k−1), k≠1; omskrivning med −1, k=1 separat villkor | B/K |
| 18 | 6–7 | Nio termer 3,15,75…; 3(5⁹−1)/(5−1)=1464843. 24,12,6…; 24(1−(1/2)⁹)/(1−1/2)=48·511/512=1533/32; hela kedjan | B |
| 18 | 8 | Matematikerskämt, första termer 1,1/2,1/4,1/8…; gränsvärde sₙ→2, halvor visualiseras, kⁿ→0 | B/D/K: gränsvärdesnotation |
| 18 | 9 | Sigma n=3…8, 2³+…+2⁸, första term 8, sex termer, kvot 2; 8(2⁶−1)/(2−1)=504, inte filmtranskriptets 510 | B/K |
| 18 | 10–11 | NOKflex 2247–2261; särskild notering 2251 (endast nummer i PDF); tre mål | B |
| 19 | 1–2 | Sparande 2000 kr i början av 10 år, 3%; precis efter tionde, 0…9 ränteperioder, 2000(1,03¹⁰−1)/(1,03−1)≈22928 kr | B/D |
| 19 | 3–4 | Matematiskt medicineringsschema 20 g, halvering per dag, kumulativ dos 10 dagar, 20(1−0,5¹⁰)/(1−0,5)≈39,96 g ≈40 g; ej medicinskt råd | B/D |
| 19 | 5–7 | Annuitetslån 2,5 miljoner, 3,5%, 25 år, första betalning efter 1 år; slutvärde 2500000·1,035²⁵, betalningar x, x·1,035,…,x·1,035²⁴; likställ geometrisk summa och slutvärde, lös ut x≈151685 kr | B/D |
| 19 | 8–9 | NOKflex 2262–2276; tre individuella mål | B |

Figurer ska inte avslöja svar före avsiktlig återkoppling. Externa undervisningsdemonstrationer i lektion 15 bevaras. Lärobokens uppgiftsnummer hämtas från PDF, inte äldre transkript. Inga nya Socrative-koder. Ingen mindmap. Filmgranskning och visuell QA kvarstår; ingen publicering på main innan övriga blockerande fel är åtgärdade.


## Implementationsstatus 2026-12-02

Fem utkast sparade på arbetsgrenen. Lektion 15: 11 bilder, 16: 9, 17: 8, 18: 11, 19: 8 (47 totalt). Kursindex, talföljdsindex och planering är länkade på arbetsgrenen. I lektion 19 ligger sparandet på bild 2, medicineringsmodellen på bild 3, annuitetslånet på bild 4–6, eget arbete och avslutning på bild 7–8; dessa ersätter de preliminära bildnumren ovan.

### Genomförda kontroller

- Statisk kontroll av alla fem HTML-filer från GitHub: unika slide-ID:n, alla genomgångslänkar pekar på existerande slide-ID:n, rätt uppgiftsintervall och obligatorisk instruktion, alla facitdetaljer stängda i källan och balanserade math-element. Detta är inte ett webbläsartest.
- Oberoende räkning: sparande 22 927,75862294148 kr, kumulativ dos 39,9609375 g, annuitet 151 685,08852760983 kr, geometriska summor 1 464 843 och 47,90625 = 1533/32, förskjuten summa 504. Den medicinska uppgiften är tydligt märkt som en matematisk modell.
- Källbaserade demonstrationer: Chalmers Hanoi, tandpetarfilm och korvreklam finns i lektion 15. Länkarnas funktion i extern tjänst är ännu inte verifierad. Filmtranskriptionens historiska årtal har inte kopierats okritiskt.
- Inget hemligt bedömningsmaterial eller bedömningslänk har överförts. Extra och veckokoll har ingen egen webblektion.
- Avgränsade talföljdskomponenter och QA-script skapade. Browser-QA konfigurerad för fyra storlekar samt klassrums- och standardläge, men körresultat ej godkända i denna granskning.

### Öppet före publicering

1. Kontrollera samtliga källpunkter rad för rad mot faktisk elevversion; slutgranskning A–D är inte klar.
2. Kontrollera externa demonstrationslänkar och uppspelningsfunktion. NOKflex-åtkomst med elevkonto är inte verifierad.
3. Kör browser-QA och åtgärda fel. Inspektera faktiska skärmdumpar i fyra storlekar, inklusive alla relevanta interaktioner och svar i klassrumsläge. Kontrollera att längre lösningskedjor och figurer ryms, inte enbart att sidan kan scrollas.
4. Regressionstesta berörda navigationer och tidigare Ma5-lektioner.
5. Först när övriga blockerande fel är åtgärdade: publicera till main och verifiera GitHub Pages. Filmer jämförs separat efter publicering enligt lärarens beslut.
6. Ingen elevprövning ännu.

**Status: utkast skapade, granskning pågår. Inte publicerade eller slutgodkända.**

## Publiceringsbeslut 2026-12-02
Läraren begär att lektionerna publiceras först. Denna version förs därför över till main som preliminärt publicerad undervisningsversion, inte som slutgodkänd. Den återstående källgranskningen, filmjämförelsen och visuella/tekniska granskningen ska dokumenteras separat. Det första browser-QA-felet gällde en stängd planeringsvecka; testet är rättat, men den nya körningen har inte slutverifierats. Extra och veckokoll har inte egna webblektioner. Läraren visar själv veckokollets länk.

## Filmgranskning och rättelser 2026-12-03

Codex jämförde de fem publicerade elevversionerna med bildserier från samtliga originalfilmer och original-PDF:erna. Enskilda filmrutor kontrollerades vid centrala beräkningar. Oberoende räkning bekräftade facitsvaren, inklusive 504 i den förskjutna geometriska summan. Filmens tavla visar 504 vid 22:36.

Kaninmodellen förtydligar att ett par som föds i månad m får sitt första nya par i månad m+2 och varför de två föregående antalen adderas. Delsummodellen visar exakta värden för alla tio steg och webbläsartestet verifierar samtliga. Halveringsexemplet visar de båda likvärdiga formerna av summaformeln från filmen (08:55) och förklarar valet av positiv nämnare. Stapeln och uträkningen visas sida vid sida i bred vy. Annuitetens mellanled med multiplikation av båda led skrivs om på kortare rader för att vara läsbara även på mobil.
